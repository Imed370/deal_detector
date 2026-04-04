from fastapi import FastAPI, Depends
from fastapi.staticfiles import StaticFiles
from .routers import results, stats, dashboard, auth
import os

app = FastAPI()

app.include_router(results.router)
app.include_router(stats.router)
app.include_router(dashboard.router)
app.include_router(auth.router)

app.mount("/", StaticFiles(directory="dist", html=True), name="frontend")

@app.get("/api")
def get_root(current_user=Depends(auth.get_current_user)):
    return {"message": "Api is running"}

