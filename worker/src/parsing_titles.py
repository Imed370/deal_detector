import redis
import json
import os
from dotenv import load_dotenv

def start_parsing_worker():
    print("started parsing worker", flush=True)
    load_dotenv()

    #r = redis.Redis(host=os.getenv("REDIS_HOST"), port=os.getenv("REDIS_PORT"), db=0)

    while True:
        job_data = None#r.blpop("parsing_queue", timeout=0)

        if job_data:
            _, job_json = job_data
            job = json.loads(job_json)

            #receive in batches and process?
            job_to_insert = parse_title(job_json)
            #r.rpush("validity_queue", json.dumps(job_to_insert))
            #push in batches?

def parse_title(job):
    print("parsing title")
