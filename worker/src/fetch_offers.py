import requests 
import json
import os
from datetime import datetime, timezone, time
import redis
from dotenv import load_dotenv
from authorization import getToken
import psycopg2
from lib.oauthclient.model.model import environment

def time_is_between(begin_hour, end_hour):
    check_time = datetime.now(timezone.utc).time()
    begin_time = time(begin_hour, 0)
    end_time = time(end_hour, 0)
    if begin_time < end_time:
        return check_time >= begin_time and check_time <= end_time
    else:
        return check_time >= begin_time or check_time <= end_time
    

def fetch_offers():
    if time_is_between(2,6):
        return 1
    print("fetching offers...",flush=True)

    token = getToken(environment.PRODUCTION)
    load_dotenv()
    redis_instance = redis.Redis(host=os.getenv("REDIS_HOST"), port=os.getenv("REDIS_PORT"), db=0)

    conn = psycopg2.connect(
        host=os.getenv("POSTGRES_HOST"),
        database=os.getenv("POSTGRES_DB"),
        user=os.getenv("POSTGRES_USER"),
        password=os.getenv("POSTGRES_PASSWORD"),
        port=os.getenv("POSTGRES_PORT")
    )
    cur = conn.cursor()
    print("database connected",flush=True)

    cur.execute("SELECT sp.name,st.term,sp.category_id,sp.condition_ids " \
                "FROM search_profiles sp INNER JOIN search_terms st "\
                "ON sp.id = st.search_profile_id")
    print("search profile query success",flush=True)

    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
        "X-EBAY-C-MARKETPLACE-ID": os.getenv("EBAY_MARKETPLACE_ID")
    }

    item_list = []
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

                if redis_instance.exists(f"seen_item:{item["itemId"]}"):
                    continue
                else:
                    redis_instance.set(f"seen_item:{item["itemId"]}", 1, ex=(7 * 24 * 3600))
                listing = {
                    "ebay_id": item["itemId"],
                    "item_condition_id": {},
                    "title": item["title"],
                    "price": int(float(item["price"]["value"])*100),
                    "shipping": int(float(shipping_cost)*100),
                    "search_profile": sp_name,
                    "item_url": item["itemWebUrl"],
                    "condition":item["conditionId"],
                    "viable": False,

                    "attributes":{
                        "cpu":"",
                        "ram":"",
                        "model":"",
                        "brand":"",
                        "storage":""
                    }   
                }
                ebayId = listing["ebay_id"]
                if ebayId not in seen_ids and listing["shipping"] >= 0:
                    item_list.append(listing) 
                    batch.append(listing)
                    seen_ids.add(ebayId)   
            redis_instance.rpush("parsing_queue", json.dumps(batch))
            print("batch pushed to parsing queue")
        else:
            print("Error:", response.status_code, response.text, flush=True)

    

    for item in item_list:
        cur.execute("INSERT INTO offers (ebay_id, offer_status, title, price, shipping_cost, item_url)" \
                    "VALUES (%s,%s,%s,%s,%s,%s)" \
                    "ON CONFLICT (ebay_id) DO NOTHING",
                    (item["ebay_id"], "pending", item["title"], item["price"], item["shipping"], item["item_url"])
        )
        conn.commit()
    print("offers added to the database",flush=True)
        
