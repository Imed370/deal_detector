from datetime import datetime, timezone
from fastapi import APIRouter, Depends
from backend.src.utils import get_db
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import text
import time, redis, os
from dotenv import load_dotenv
from .auth import get_current_user

router = APIRouter()
load_dotenv()
redis_instance = redis.Redis(host=os.getenv("REDIS_HOST"), port=int(os.getenv("REDIS_PORT")), db=0)
app_start_time = int(time.time())


@router.get("/dashboard/recent_deals")
def endpoint_get_recent_deals(current_user=Depends(get_current_user), db: Session = Depends(get_db)):
    query = text("""
                SELECT o.title, o.image_url, o.price, o.shipping_cost
                FROM offers o inner join detected_deals d ON o.ebay_id = d.offer_id
                ORDER BY d.detected_at DESC
                LIMIT 5
            """)
    response = db.execute(query)
    results = response.mappings().all()
    return {"recent_deals": results}

@router.get("/dashboard/new_offers")
def endpoint_get_new_offers(current_user=Depends(get_current_user), db: Session = Depends(get_db)):
    query = text("""
                SELECT DATE_TRUNC('week', created_at) AS week_start, COUNT(*) AS offer_count
                FROM offers
                WHERE created_at >= NOW() - INTERVAL '1 month'
                GROUP BY week_start
                ORDER BY week_start; 
            """)
    response = db.execute(query)
    results = response.mappings().all()
    return {"new_offers": results}

@router.get("/dashboard/top_categories")
def endpoint_get_top_categories(current_user=Depends(get_current_user), db: Session = Depends(get_db)):
    query = text("""
                SELECT c.name, count(*) AS offer_count
                FROM offers o 
                JOIN item_conditions ic ON o.item_condition_id = ic.id
                JOIN items i ON i.name = ic.item_name
                JOIN categories c ON c.id = i.category_id
                GROUP BY c.name
                ORDER BY offer_count DESC;
            """)
    response = db.execute(query)
    results = response.mappings().all()
    return {"top_categories": results}

@router.get("/dashboard/metrics")
def endpoint_get_metrics(current_user=Depends(get_current_user)):
    
    now = datetime.now(timezone.utc)
    day_key = f"metrics:api_calls:daily:{now:%Y-%m-%d}"
    month_key = f"metrics:api_calls:monthly:{now:%Y-%m}"

    daily_val, monthly_val, last_fetch = redis_instance.mget(day_key, month_key, "last_fetch_timestamp")

    return {
        "started_at": app_start_time,
        "fetched_at": last_fetch,
        "daily_count": int(daily_val or 0),
        "monthly_count": int(monthly_val or 0)
    }