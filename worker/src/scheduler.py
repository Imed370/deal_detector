import schedule
import threading
import time
from fetch_offers import fetch_offers
from update_last_seen import update_last_seen
from update_offer_status import update_offer_status
from deal_detection import start_deal_detection
from parsing_titles import start_parsing_worker
from price_stats import price_stats
from viability_check import start_viability_check
from authorization import loadConfigFromEnvFile

loadConfigFromEnvFile()

worker_thread = threading.Thread(target=start_parsing_worker, daemon=True)
worker_thread.start()

schedule.every(5).minutes.do(fetch_offers)
schedule.every().day.at("02:00", "Europe/Amsterdam").do(update_last_seen)
schedule.every().day.at("02:30", "Europe/Amsterdam").do(update_offer_status)
schedule.every().day.at("03:00", "Europe/Amsterdam").do(price_stats)
#backup contents of database to sd card?

while True:
    schedule.run_pending()
    time.sleep(1)