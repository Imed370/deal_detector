import psycopg2
import os
import csv
from dotenv import load_dotenv

load_dotenv() 

db_user = os.getenv("POSTGRES_USER")
db_password = os.getenv("POSTGRES_PASSWORD")
db_host = os.getenv("POSTGRES_HOST")
db_port = os.getenv("POSTGRES_PORT")
db_name = os.getenv("POSTGRES_DB")

conn = psycopg2.connect(
    host= db_host,
    database= db_name,
    user= db_user,
    password= db_password,
    port=db_port
)

cur = conn.cursor()

cur.execute("SELECT * FROM OFFERS")

with open("titles.csv", mode="w", newline="", encoding="utf-8") as file:
    writer = csv.writer(file)
    writer.writerow(["text"])
    for _ in range(1000):
        x = cur.fetchone()[5]
        writer.writerow([x])



    