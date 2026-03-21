import redis
import json
import os
import spacy
from dotenv import load_dotenv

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

            job_batch_to_insert = parse_titles(job_batch, nlp)
            redis_instance.rpush("validity_queue", json.dumps(job_batch_to_insert))
            print("pushed batch to validity queue")


def parse_titles(job_batch, nlp):
    print("parsing batch of titles")
    titles = [item["title"] for item in job_batch]
    docs = nlp.pipe(titles, batch_size=32)

    for item, doc in zip(job_batch, docs):
        attr = findKeyWords(doc)
        item["attributes"] = attr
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


