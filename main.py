from fastapi import FastAPI
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
import uvicorn

from data import get_window

app = FastAPI()
app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/")
async def home():
    with open("templates/index.html") as f:
        return HTMLResponse(f.read())
    
# Dynamic window endpoint
@app.get("/window")
async def window(start: int = 0, size: int = 300, interval: str = "1m"):
    data = await get_window(start, size, interval)
    return data

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
    