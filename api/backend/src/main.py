from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse


app = FastAPI()
app.mount("/assets", StaticFiles(directory="dist/assets"), name="assets")

@app.get("/")
def serveReact():
    return FileResponse("dist/index.html")

@app.get("/api")
def get_root():
    return {"message": "Api is running"}
