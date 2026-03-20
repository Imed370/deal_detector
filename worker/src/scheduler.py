import schedule
import time, os
from fetch_offers import fetch_offers
from update_last_seen import update_last_seen
from update_offer_status import update_offer_status
from deal_detection import deal_detection
from parsing_titles import parsing_titles
from price_stats import price_stats
from viability_check import viability_check
from authorization import loadConfigFromEnvFile

def main():
    loadConfigFromEnvFile()

    schedule.every(20).minutes.do(fetch_offers)
    schedule.every().day.at("02:00", "Europe/Amsterdam").do(update_last_seen)
    schedule.every().day.at("02:30", "Europe/Amsterdam").do(update_offer_status)
    schedule.every().day.at("03:00", "Europe/Amsterdam").do(price_stats)

    while True:
        schedule.run_pending()
        time.sleep(1)


if __name__ == "__main__":
    if os.getenv("CI") != "true":
        main()