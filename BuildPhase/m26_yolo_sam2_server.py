"""Real YOLO-World inference API for Google Colab.

Install dependencies, then run this module in Colab or locally. The API accepts
an image and a free-text class prompt and returns real pixel-coordinate boxes.
The device is selected automatically; CPU is supported for functional smoke tests.
There is intentionally no mock inference path.
"""
from __future__ import annotations

import io
import os
import re
import sys
import time
import base64
from pathlib import Path
from typing import Any

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import torch
import numpy as np
from ultralytics import YOLO

MODEL_NAME = os.getenv("YOLO_WORLD_MODEL", "yolov8s-worldv2.pt")
DEFAULT_CONF = float(os.getenv("YOLO_WORLD_CONF", "0.15"))
DEFAULT_IOU = float(os.getenv("YOLO_WORLD_IOU", "0.45"))
REQUESTED_DEVICE = os.getenv("YOLO_WORLD_DEVICE", "auto").strip().lower()
SAM2_SIZE = os.getenv("SAM2_SIZE", "tiny").strip().lower()
SAM2_CHECKPOINT = os.getenv("SAM2_CHECKPOINT", f"/content/sam2.1_hiera_{SAM2_SIZE}.pt")
SAM2_REPO = Path(os.getenv("SAM2_REPO", "/content/sam2"))
SAM2_CONFIG_NAMES = {"tiny": "t", "small": "s", "base_plus": "b+", "large": "l"}
SAM2_CONFIG_PATH = SAM2_REPO / "sam2" / "configs" / "sam2.1" / f"sam2.1_hiera_{SAM2_CONFIG_NAMES.get(SAM2_SIZE, 't')}.yaml"
# Hydra resolves SAM2 configs from the installed `sam2` config module. The
# package-relative name includes the `configs/` prefix.
SAM2_CONFIG_NAME = f"configs/sam2.1/sam2.1_hiera_{SAM2_CONFIG_NAMES.get(SAM2_SIZE, 't')}.yaml"


def resolve_device(requested: str) -> str:
    """Use CUDA when available and fall back to CPU for smoke tests."""
    if requested in {"", "auto"}:
        return "0" if torch.cuda.is_available() else "cpu"
    if requested != "cpu" and not torch.cuda.is_available():
        return "cpu"
    return requested


# Ultralytics accepts CUDA indexes such as "0". SAM2 calls model.to(device)
# and needs a torch-compatible device name such as "cuda" or "cpu".
YOLO_DEVICE = resolve_device(REQUESTED_DEVICE)
SAM2_DEVICE = "cuda" if YOLO_DEVICE != "cpu" and torch.cuda.is_available() else "cpu"
# Internal compatibility alias for existing YOLO code paths.
DEVICE = YOLO_DEVICE

app = FastAPI(title="M26 YOLO-World + SAM2.1 API", version="2.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

model: YOLO | None = None
loaded_model_name: str | None = None
model_error: str | None = None
sam2_predictor: Any | None = None
sam2_error: str | None = None


def load_model(model_name: str = MODEL_NAME) -> YOLO:
    global model, model_error, loaded_model_name
    if model is not None and loaded_model_name == model_name:
        return model
    try:
        model = YOLO(model_name)
        loaded_model_name = model_name
        model_error = None
        return model
    except Exception as exc:
        model_error = f"Không tải được YOLO-World '{model_name}': {exc}"
        raise RuntimeError(model_error) from exc


def parse_classes(prompt: str) -> list[str]:
    text = re.sub(
        r"\b(tìm|phát hiện|detect|find|all|tất cả|trong ảnh|trên ảnh)\b",
        " ", prompt, flags=re.I,
    )
    text = re.sub(r"\s+(và|and|hoặc|or)\s+", ",", text, flags=re.I)
    parts = [re.sub(r"\s+", " ", p).strip(" .,:;!?\"'") for p in re.split(r"[,;\n]+", text)]
    aliases = {
        "ô tô": "car", "oto": "car", "xe hơi": "car", "xe ô tô": "car",
        "xe máy": "motorcycle", "xe đạp": "bicycle", "xe dap": "bicycle",
        "người": "person", "con người": "person", "xe tải": "truck",
        "xe buýt": "bus", "đèn giao thông": "traffic light", "biển báo": "stop sign",
    }
    classes: list[str] = []
    for part in parts:
        part = aliases.get(part.lower(), part)
        if part and part.lower() not in {c.lower() for c in classes}:
            classes.append(part)
    return classes[:32]


def load_sam2():
    """Lazy-load SAM2 so the existing detection-only endpoint stays usable."""
    global sam2_predictor, sam2_error
    if sam2_predictor is not None:
        return sam2_predictor
    try:
        # The Colab setup clones SAM2 to /content/sam2.  Editable installation
        # can be skipped or lose its kernel path, so make the source checkout
        # importable as a fallback before importing the package.
        sam2_repo = str(SAM2_REPO.resolve())
        if sam2_repo not in sys.path:
            sys.path.insert(0, sam2_repo)
        # SAM2 refuses to import when Python runs from the repository's
        # parent directory (/content in Colab), because that shadows the
        # installed package with the cloned repository folder.
        repo_parent = SAM2_REPO.resolve().parent
        # Removing the repository parent from sys.path is required even when
        # the notebook already changed the current directory to /tmp.
        sys.path[:] = [
            entry for entry in sys.path
            if Path(entry or os.getcwd()).resolve() != repo_parent
        ]
        if Path.cwd().resolve() == repo_parent:
            os.chdir('/tmp')
        from sam2.build_sam import build_sam2
        from sam2.sam2_image_predictor import SAM2ImagePredictor
        if not Path(SAM2_CHECKPOINT).exists():
            raise FileNotFoundError(f"Không tìm thấy checkpoint SAM2: {SAM2_CHECKPOINT}")
        if not SAM2_CONFIG_PATH.exists():
            raise FileNotFoundError(f"Không tìm thấy config SAM2: {SAM2_CONFIG_PATH}")
        sam_model = build_sam2(SAM2_CONFIG_NAME, SAM2_CHECKPOINT, device=SAM2_DEVICE)
        sam2_predictor = SAM2ImagePredictor(sam_model)
        sam2_error = None
        return sam2_predictor
    except Exception as exc:
        sam2_error = f"Không tải được SAM2.1: {exc}"
        raise RuntimeError(sam2_error) from exc


def detect_image(pil_image: Image.Image, prompt: str, model_name: str, confidence: float, iou: float):
    if not prompt.strip():
        raise HTTPException(status_code=400, detail="Prompt không được để trống.")
    classes = parse_classes(prompt)
    if not classes:
        raise HTTPException(status_code=400, detail="Không tách được nhãn từ prompt. Ví dụ: car, person, bus")
    if not 0 < confidence < 1 or not 0 < iou < 1:
        raise HTTPException(status_code=400, detail="confidence và iou phải nằm trong khoảng (0, 1).")
    if model_name not in {"yolov8s-worldv2.pt", "yolov8m-worldv2.pt", "yolov8l-worldv2.pt"}:
        raise HTTPException(status_code=400, detail=f"Model không được phép: {model_name}")
    detector = load_model(model_name)
    detector.set_classes(classes)
    started = time.perf_counter()
    results = detector.predict(source=pil_image, conf=confidence, iou=iou, device=DEVICE, verbose=False)
    elapsed = round((time.perf_counter() - started) * 1000)
    result = results[0]
    boxes: list[dict[str, Any]] = []
    if result.boxes is not None:
        xyxy = result.boxes.xyxy.detach().cpu().tolist()
        scores = result.boxes.conf.detach().cpu().tolist()
        class_ids = result.boxes.cls.detach().cpu().tolist()
        names = result.names
        for coords, score, class_id in zip(xyxy, scores, class_ids):
            x1, y1, x2, y2 = coords
            boxes.append({
                "label": str(names[int(class_id)]),
                "score": round(float(score), 5),
                "x": round(max(0.0, x1)), "y": round(max(0.0, y1)),
                "width": round(max(0.0, x2 - x1)), "height": round(max(0.0, y2 - y1)),
            })
    return classes, boxes, elapsed


def encode_mask(mask: np.ndarray) -> str:
    binary = mask.astype(bool)
    rgba = np.zeros((*binary.shape, 4), dtype=np.uint8)
    rgba[binary] = (35, 104, 242, 150)
    image = Image.fromarray(rgba, mode="RGBA")
    buffer = io.BytesIO()
    image.save(buffer, format="PNG", optimize=True)
    return base64.b64encode(buffer.getvalue()).decode("ascii")


def segment_boxes(pil_image: Image.Image, boxes: list[dict[str, Any]]) -> tuple[list[dict[str, Any]], int]:
    # There is nothing for SAM2 to segment when YOLO found no objects.  Avoid
    # loading a 150 MB checkpoint just to return an empty result.
    if not boxes:
        return boxes, 0
    predictor = load_sam2()
    started = time.perf_counter()
    image_array = np.asarray(pil_image)
    predictor.set_image(image_array)
    for box in boxes:
        xyxy = np.array([box["x"], box["y"], box["x"] + box["width"], box["y"] + box["height"]], dtype=np.float32)
        context = torch.inference_mode()
        autocast = (
            torch.autocast("cuda", dtype=torch.bfloat16)
            if SAM2_DEVICE == "cuda"
            else torch.autocast("cpu", enabled=False)
        )
        with context, autocast:
            masks, scores, _ = predictor.predict(box=xyxy, multimask_output=False)
        mask = masks[0] if masks.ndim == 3 else masks
        box["mask_png_base64"] = encode_mask(mask)
        box["mask_score"] = round(float(np.asarray(scores).reshape(-1)[0]), 5)
    return boxes, round((time.perf_counter() - started) * 1000)


@app.get("/")
def root():
    return {"service": "yolo-world", "status": "ok", "model": MODEL_NAME}


@app.get("/health")
def health():
    return {
        "ok": model_error is None,
        "service": "yolo-world",
        "model": loaded_model_name or MODEL_NAME,
        "requested_device": REQUESTED_DEVICE,
        "device": YOLO_DEVICE,
        "sam2_device": SAM2_DEVICE,
        "cuda_available": torch.cuda.is_available(),
        "cuda_device": torch.cuda.get_device_name(0) if torch.cuda.is_available() else None,
        "model_loaded": model is not None,
        "sam2": {"available": sam2_predictor is not None, "size": SAM2_SIZE, "error": sam2_error},
        "error": model_error,
    }


@app.post("/detect")
async def detect(
    image: UploadFile = File(...),
    prompt: str = Form(...),
    model_name: str = Form(MODEL_NAME),
    confidence: float = Form(DEFAULT_CONF),
    iou: float = Form(DEFAULT_IOU),
):
    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(status_code=415, detail="File tải lên phải là ảnh.")
    image_bytes = await image.read()
    if not image_bytes:
        raise HTTPException(status_code=400, detail="Ảnh rỗng.")
    try:
        pil_image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        pil_image.load()
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Không đọc được ảnh: {exc}") from exc

    try:
        classes, boxes, elapsed = detect_image(pil_image, prompt, model_name, confidence, iou)
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=502, detail=f"YOLO-World inference lỗi: {exc}") from exc

    return {
        "ok": True,
        "provider": "m26-yolo-world",
        "model": model_name,
        "prompt": prompt,
        "classes": classes,
        "image": image.filename,
        "image_width": pil_image.width,
        "image_height": pil_image.height,
        "inference_ms": elapsed,
        "boxes": boxes,
    }


@app.post("/analyze")
async def analyze(
    image: UploadFile = File(...),
    prompt: str = Form(...),
    model_name: str = Form(MODEL_NAME),
    confidence: float = Form(DEFAULT_CONF),
    iou: float = Form(DEFAULT_IOU),
):
    """Run YOLO-World and SAM2.1 in one Colab request."""
    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(status_code=415, detail="File tải lên phải là ảnh.")
    image_bytes = await image.read()
    try:
        pil_image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        pil_image.load()
        started = time.perf_counter()
        classes, boxes, yolo_ms = detect_image(pil_image, prompt, model_name, confidence, iou)
        boxes, sam2_ms = segment_boxes(pil_image, boxes)
    except HTTPException:
        raise
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=502, detail=f"YOLO/SAM2 inference lỗi: {exc}") from exc
    return {
        "ok": True, "provider": "m26-yolo-world-sam2", "model": model_name,
        "sam2_model": f"sam2.1_hiera_{SAM2_SIZE}", "prompt": prompt,
        "classes": classes, "image": image.filename,
        "image_width": pil_image.width, "image_height": pil_image.height,
        "yolo_ms": yolo_ms, "sam2_ms": sam2_ms,
        "inference_ms": round((time.perf_counter() - started) * 1000),
        "boxes": boxes,
    }
