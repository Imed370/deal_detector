from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from .routers import results, stats


app = FastAPI()
app.mount("/assets", StaticFiles(directory="dist/assets"), name="assets")

app.include_router(results.router)
app.include_router(stats.router)

@app.get("/")
def serveReact():
    return FileResponse("dist/index.html")

@app.get("/api")
def get_root():
    return {"message": "Api is running"}


#use sqlalchemy to make database session 
#functions in endpoints to call queries files
#oauth for authentication?
