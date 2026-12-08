# MediRead OCR service

FastAPI stub that extracts biomarker values from lab report PDFs.

```bash
cd api
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --port 8000 --reload
```

Then point the Next.js route handler at it (`NEXT_PUBLIC_API_URL` in `.env.local`)
and replace the stub body of `POST` in `src/app/api/analyze/route.ts` with a
forwarded multipart request to `/analyze`. Interpretation stays in
`src/lib/biomarkers.ts` so frontend and backend share one source of truth.
