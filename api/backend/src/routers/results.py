from fastapi import APIRouter, Depends
from backend.src.utils import get_db
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import text
from .auth import get_current_user

router = APIRouter()

@router.get("/results/{search_profile_id}")
def endpoint_get_results(search_profile_id: int, deals_only: bool = False, current_user = Depends(get_current_user), db: Session = Depends(get_db)):
    if not deals_only:
        query = text("""
                    SELECT ebay_id, item_condition_id, title, price, shipping_cost, item_url, image_url
                    FROM offers
                    WHERE search_profile_id = :search_profile_id
                """)
    else:
        query = text("""
                    SELECT o.ebay_id, o.item_condition_id, o.title, o.price, o.shipping_cost, o.item_url, o.image_url 
                    FROM detected_deals d inner join offers o on d.offer_id = o.ebay_id 
                    WHERE o.search_profile_id = :search_profile_id
                """)
    response = db.execute(query, {"search_profile_id": search_profile_id})
    results = response.mappings().all()
    return {"results": results}


@router.get("/results/search_profiles")
def endpoint_get_search_profiles(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    response = db.execute(text("SELECT id, name, category_id FROM search_profiles"))
    results = response.mappings().all()
    return {"search_profiles": results}


class SearchProfileCreate(BaseModel):
    name: str
    category_id: int
    condition_ids: str

@router.post("/results/search_profiles")
def endpoint_post_search_profile(sp: SearchProfileCreate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    query = text("""
                INSERT INTO search_profiles (name, category_id, condition_ids)
                VALUES (:name, :category_id, :condition_ids)
                ON CONFLICT(name) DO NOTHING
                RETURNING id
            """)
    result = db.execute(query, {
        "name": sp.name,
        "category_id": sp.category_id,
        "condition_ids": sp.condition_ids
    })
    row = result.fetchone()
    db.commit()

    if row is None:
        return {"status": "exists"}
    else:
        return {"status": "created", "id": row.id}


@router.get("/results/search_terms/{search_profile_id}")
def endpoint_get_search_terms(search_profile_id: int, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    query = text("SELECT * FROM search_terms WHERE search_profile_id = :search_profile_id")
    response = db.execute(query, {"search_profile_id": search_profile_id})
    results = response.mappings().all()
    return {"search_terms": results}


class SearchTermCreate(BaseModel):
    term: str
    search_profile_id: int

@router.post("/results/search_terms")
def endpoint_post_search_terms(st: SearchTermCreate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    query = text("""
                INSERT INTO search_terms (term, search_profile_id)
                VALUES (:term, :search_profile_id)
                ON CONFLICT(term, search_profile_id) DO NOTHING
                RETURNING id
            """)
    result = db.execute(query, {"term": st.term, "search_profile_id": st.search_profile_id})
    row = result.fetchone()
    db.commit()

    if row is None:
        return {"status": "exists"}
    else:
        return {"status": "created", "id": row.id}
