import redis
import json
import os
import spacy
from dotenv import load_dotenv
import psycopg2
from database_connection import get_connection, release_connection

def start_parsing_worker():
    print("started parsing worker", flush=True)
    load_dotenv()
    nlp = spacy.load("lib/ner_model")
    redis_instance = redis.Redis(host=os.getenv("REDIS_HOST"), port=int(os.getenv("REDIS_PORT")), db=0)

    while True:
        job_data = redis_instance.blpop("parsing_queue", timeout=0)

        if job_data:
            _, job_json = job_data
            job_batch = json.loads(job_json)
            print("removed batch from parsing queue",flush=True)

            job_batch_to_insert = parse_titles(job_batch, nlp)
            redis_instance.rpush("viability_queue", json.dumps(job_batch_to_insert))
            print("pushed batch to viability queue",flush=True)


def parse_titles(job_batch, nlp):
    print("parsing batch of titles",flush=True)
    titles = [item["title"] for item in job_batch]
    docs = nlp.pipe(titles, batch_size=32)
    
    conn = get_connection()
    cur = conn.cursor()
    print("database connected in parsing worker",flush=True)

    for item, doc in zip(job_batch, docs):
        attr = findKeyWords(doc)
        item["attributes"] = attr
        brand = attr["brand"] if attr["brand"] != "" else None
        model = attr["model"] if attr["model"] != "" else None
        condition = "used" if item["condition"] == "3000" else "broken"

        if model:
            cur.execute("INSERT INTO items (name, brand, category_id) "\
                        "VALUES (%s,%s,%s) "\
                        "ON CONFLICT (name) "\
                        "DO UPDATE SET brand = COALESCE(items.brand, EXCLUDED.brand)",
                        (model, brand, item["category_id"])
            )
            cur.execute("INSERT INTO item_conditions (item_name, item_condition) "\
                        "VALUES (%s,%s) "\
                        "ON CONFLICT (item_name, item_condition) "\
                        "DO UPDATE SET item_name = EXCLUDED.item_name "\
                        "RETURNING id",
                        (model,condition)
            )
            condition_id = cur.fetchone()[0]
            cur.execute("INSERT INTO item_data (item_condition_id) "\
                        "VALUES (%s) "\
                        "ON CONFLICT (item_condition_id) DO NOTHING",
                        (condition_id,)
            )
            cur.execute("UPDATE offers "\
                        "SET item_condition_id = %s " \
                        "WHERE ebay_id = %s ",
                        (condition_id, item["ebay_id"])           
            )
    conn.commit()
    release_connection(conn)
    return job_batch

def findKeyWords(doc):
    attributes = {
        "cpu": "",
        "ram": "",
        "model": "",
        "brand": "",
        "storage": ""
    }

    for ent in doc.ents:
        if ent.label_ == "PROCESSOR" and not attributes["cpu"]:
            attributes["cpu"] = ent.text

        elif ent.label_ == "RAM" and not attributes["ram"]:
            attributes["ram"] = ent.text

        elif ent.label_ == "MODEL" and not attributes["model"]:
            attributes["model"] = ent.text

        elif ent.label_ == "BRAND" and not attributes["brand"]:
            attributes["brand"] = ent.text

        elif ent.label_ == "STORAGE" and not attributes["storage"]:
            attributes["storage"] = ent.text
    
    return attributes


