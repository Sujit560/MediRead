"""MediRead OCR + extraction service (FastAPI).

Extracts biomarker values from a lab report PDF and returns them as JSON.
The Next.js route handler (/src/app/api/analyze/route.ts) calls this service
in production and interprets the returned values with the shared engine.

Run:  uvicorn main:app --port 8000 --reload
"""

import re
from typing import Optional

import pdfplumber
from fastapi import FastAPI, UploadFile
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="mediread-ocr", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["POST"],
)

# Aliases map report wording -> biomarker keys shared with src/lib/biomarkers.ts
ALIASES = {
    "hemoglobin": ["hemoglobin", "hgb", "hb"],
    "wbc": ["wbc", "white blood cell", "leukocyte"],
    "platelets": ["platelet", "plt"],
    "glucose": ["glucose", "fasting blood sugar", "fbs"],
    "hba1c": ["hba1c", "a1c", "glycated hemoglobin"],
    "cholesterol": ["total cholesterol"],
    "ldl": ["ldl"],
    "hdl": ["hdl"],
    "triglycerides": ["triglyceride", "tg"],
    "tsh": ["tsh", "thyroid stimulating hormone"],
    "creatinine": ["creatinine"],
    "alt": ["alt", "alanine aminotransferase", "sgpt"],
    "ast": ["ast", "aspartate aminotransferase", "sgot"],
}


def extract_text(pdf_file) -> str:
    chunks = []
    with pdfplumber.open(pdf_file) as pdf:
        for page in pdf.pages:
            chunks.append(page.extract_text() or "")
    return "
".join(chunks)


def extract_values(text: str) -> dict[str, float]:
    values: dict[str, float] = {}
    lowered = text.lower()
    for key, aliases in ALIASES.items():
        for alias in aliases:
            # e.g. "Hemoglobin ....... 14.2" or "Glucose: 128"
            match = re.search(re.escape(alias) + r"[^\d\-]{0,40}(-?\d+(?:\.\d+)?)", lowered)
            if match:
                values[key] = float(match.group(1))
                break
    return values


@app.post("/analyze")
async def analyze(file: UploadFile):
    text = extract_text(file.file)
    values = extract_values(text)
    return {
        "filename": file.filename,
        "values": values,
        "note": "Extraction is heuristic; always confirm with a clinician.",
    }


@app.get("/health")
async def health():
    return {"status": "ok"}
