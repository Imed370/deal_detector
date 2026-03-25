from fastapi import APIRouter, Depends
from backend.src.utils import get_db
from pydantic import BaseModel
from sqlalchemy.orm import Session

router = APIRouter()

@router.get("/results/{search_profile_id}/{deals_only}")
def endpoint_get_results(search_profile_id: int, deals_only: bool, db: Session = Depends(get_db)):
    if not deals_only:
        response = db.execute("SELECT ebay_id, item_condition_id, title, price, shipping_cost, item_url, image_url "/
                              "FROM offers WHERE search_profile_id = {search_profile_id}"
        )
        results = response.fetchall()
        return {"results": [dict(row) for row in results]}
    else:
        response = db.execute("SELECT o.ebay_id, o.item_condition_id, o.title, o.price, o.shipping_cost, o.item_url, o.image_url "\
                              "FROM detected_deals d inner join offers o on d.offer_id = o.ebay_id WHERE search_profile_id = {search_profile_id}"
        )
        results = response.fetchall()
        return {"results": [dict(row) for row in results]}


@router.get("/results/search_profiles")
def endpoint_get_search_profiles(db: Session = Depends(get_db)):
    response = db.execute("SELECT id, name, category_id FROM search_profiles")
    search_profiles = response.fetchall()
    return {"search_profiles": [dict(row) for row in search_profiles]}


class SearchProfileCreate(BaseModel):
    name: str
    category_id: int
    condition_ids: str

@router.post("/results/search_profiles")
def endpoint_post_search_profile(sp: SearchProfileCreate, db: Session = Depends(get_db)):
    db.execute("INSERT INTO search_profiles (name, category_id, condition_ids) "/
               "VALUES ({sp.name},{sp.category_id},{sp.condition_ids}) "/
               "ON CONFLICT(name) DO NOTHING")


@router.get("/results/search_terms/{search_profile_id}")
def endpoint_get_search_terms(search_profile_id: int, db: Session = Depends(get_db)):
    response = db.execute("SELECT * FROM search_terms WHERE search_profile_id = {search_profile_id}")
    search_terms = response.fetchall()
    return {"search_terms": [dict(row) for row in search_terms]}


class SearchTermCreate(BaseModel):
    term: str
    search_profile_id: int

@router.post("/results/search_terms")
def endpoint_post_search_terms(st: SearchTermCreate, db: Session = Depends(get_db)):
    db.execute("INSERT INTO search_terms (term, search_profile_id) "/
               "VALUES ({st.term},{st.condition_id}) "/
               "ON CONFLICT(name) DO NOTHING")
