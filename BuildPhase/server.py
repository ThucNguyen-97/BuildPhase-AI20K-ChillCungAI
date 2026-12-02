"""Static file server for the YOLO-World frontend.

The real detector runs in Google Colab. This local server deliberately
contains no VLM/OpenAI/mock inference path.
"""
from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

ROOT = Path(__file__).resolve().parent
HTML = ROOT / "vlm-bbox-demo.html"
app = FastAPI(title="M26 YOLO-World Frontend")
app.mount("/sample_images", StaticFiles(directory=ROOT / "sample_images"), name="sample_images")


@app.get("/")
def index():
    return FileResponse(HTML)


@app.get("/api/health")
def health():
    return {"ok": True, "service": "frontend-only", "inference": "m26-yolo-sam2"}
