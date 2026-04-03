import requests 
import json
import os, time
import redis
from datetime import datetime, timezone
from dotenv import load_dotenv
from authorization import getToken
from utilities import time_is_between
import psycopg2
from lib.oauthclient.model.model import environment
from database_connection import get_connection, release_connection


def fetch_offers():
    if time_is_between(2,6):
        return 1
    print("fetching offers...",flush=True)

    token = getToken(environment.PRODUCTION)
    load_dotenv()
    redis_instance = redis.Redis(host=os.getenv("REDIS_HOST"), port=int(os.getenv("REDIS_PORT")), db=0)

    conn = get_connection()
    cur = conn.cursor()

    cur.execute("SELECT sp.name,st.term,sp.category_id,sp.condition_ids " \
                "FROM search_profiles sp INNER JOIN search_terms st "\
                "ON sp.id = st.search_profile_id")

    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
        "X-EBAY-C-MARKETPLACE-ID": os.getenv("EBAY_MARKETPLACE_ID")
    }

    seen_ids = set()

    rows = cur.fetchmany(5)
    for row in rows:
        sp_name = row[0]
        term = row[1]
        category_id = row[2]
        conditions = row[3]

        URL = "https://api.ebay.com/buy/browse/v1/item_summary/search"
        params = {
            "q":term,
            "category_ids": category_id,
            "limit": 200,
            "sort": "newlyListed",
            "filter": f"itemLocationCountry:DE,conditionIds:{conditions}"
        }
        response = requests.get(URL, headers=headers, params=params)
        
        if response.status_code == 200:
            data = response.json()
            items = data.get("itemSummaries", [])
            print("request success",flush=True)
            batch = []

            for item in items:  
                if "shippingOptions" in item and item["shippingOptions"]:
                    shipping = item["shippingOptions"][0]
                    shipping_cost = shipping["shippingCost"]["value"]
                else:
                    shipping_cost = -1
                ebayId = item["itemId"]
                if redis_instance.exists(f"seen_item:{ebayId}"):
                    continue
                else:
                    redis_instance.set(f"seen_item:{ebayId}", 1, ex=(7 * 24 * 3600))
                listing = {
                    "ebay_id": ebayId,
                    "item_condition_id": {},
                    "title": item["title"],
                    "price": int(float(item["price"]["value"])*100),
                    "shipping": int(float(shipping_cost)*100),
                    "search_profile": sp_name,
                    "item_url": item["itemWebUrl"],
                    "image_url": item["image"]["imageUrl"],
                    "condition":item["conditionId"],
                    "category_id":category_id,
                    "viable": False,

                    "attributes":{
                        "cpu":"",
                        "ram":"",
                        "model":"",
                        "brand":"",
                        "storage":""
                    }   
                }
                if ebayId not in seen_ids and listing["shipping"] >= 0:
                    batch.append(listing)
                    seen_ids.add(ebayId)

            for item in batch:
                cur.execute("INSERT INTO offers (ebay_id, offer_status, title, price, shipping_cost, item_url, image_url, search_profile_id)" \
                            "VALUES (%s,%s,%s,%s,%s,%s,%s)" \
                            "ON CONFLICT (ebay_id) DO NOTHING",
                            (item["ebay_id"], "pending", item["title"], item["price"], item["shipping"], item["item_url"], item["image_url"], item["search_profile"])
                )
            conn.commit()
            time.sleep(3)
            redis_instance.rpush("parsing_queue", json.dumps(batch))
            print("batch pushed to parsing queue",flush=True)
        else:
            print("Error:", response.status_code, response.text, flush=True)
        
        now = datetime.now(timezone.now)
        day_key = f"metrics:ebay_api_calls:daily:{now:%Y-%m-%d}"
        month_key = f"metrics:ebay_api_calls:monthly:{now:%Y-%m}"

        pipe = redis_instance.pipeline()
        pipe.incr(day_key, 1)
        pipe.expire(day_key, 60 * 60 * 24 * 90, nx=True)

        pipe.incr(month_key, 1)
        pipe.expire(month_key, 60 * 60 * 24 * 730, nx=True)

        pipe.set("last_fetch_timestamp", int(time.time()))

        pipe.execute()

    release_connection(conn)
        
