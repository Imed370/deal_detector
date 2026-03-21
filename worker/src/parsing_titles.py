import redis
import json
import os
from dotenv import load_dotenv

def start_parsing_worker():
    print("started parsing worker", flush=True)
    load_dotenv()

    redis_instance = redis.Redis(host=os.getenv("REDIS_HOST"), port=os.getenv("REDIS_PORT"), db=0)

    while True:
        job_data = redis_instance.blpop("parsing_queue", timeout=0)

        if job_data:
            _, job_json = job_data
            job_batch = json.loads(job_json)

            #job_batch_to_insert = 
            parse_title(job_batch)
            #redis_instance.rpush("validity_queue", json.dumps(job_batch_to_insert))


def parse_title(job_batch):
    print("parsing title")
