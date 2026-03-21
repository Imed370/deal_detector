import redis
import json
import os
from dotenv import load_dotenv
import psycopg2
from database_connection import get_connection, release_connection

def start_viability_worker():
    print("started viability worker", flush=True)
    load_dotenv()
    redis_instance = redis.Redis(host=os.getenv("REDIS_HOST"), port=int(os.getenv("REDIS_PORT")), db=0)

    while True:
        job_data = redis_instance.blpop("viability_queue", timeout=0)

        if job_data:
            _, job_json = job_data
            job_batch = json.loads(job_json)
            print("removed batch from viability queue",flush=True)

            job_batch_to_insert = check_viability(job_batch)
            #redis_instance.rpush("deal_queue", json.dumps(job_batch_to_insert))
            #print("pushed batch to deal queue")

def check_viability(job_batch):
    print("viability check triggered",flush=True)
    #move database inserts from parsing worker here, so non viable items dont get inserted