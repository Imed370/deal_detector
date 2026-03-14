from fastapi import fastapi

app = FastApi()

@app.get("/")
def get_root():
    return: {"message": "Api is running"}
