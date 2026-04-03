from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from .routers import results, stats


app = FastAPI()

app.include_router(results.router)
app.include_router(stats.router)

app.mount("/", StaticFiles(directory="dist", html=True), name="frontend")

@app.get("/api")
def get_root():
    return {"message": "Api is running"}

