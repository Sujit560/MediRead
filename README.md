# 🩺 MediRead — Healthcare Triage & Lab Report Explainer

![Next.js](https://shields.io)
![TypeScript](https://shields.io)
![Tailwind CSS](https://shields.io)
![FastAPI](https://shields.io)

**Turn intimidating medical lab reports into calm, plain-language explanations before you talk to a doctor.**

🔗 **Live Demo:** [medi-read.vercel.app](https://vercel.app)

> **⚠️ Medical Disclaimer:** MediRead is an educational prototype designed to help patients understand lab terminology and prepare questions for healthcare professionals. It is **not** a medical diagnosis tool and does not replace professional medical advice.

---

## ✨ Key Features

- **Plain-Language Biomarker Cards:** Translates complex lab values into clear, jargon-free explanations showing your result, typical reference range, and status (`normal`, `borderline`, or `low/high`).
- **Auto-Generated Doctor Questions:** Automatically creates tailored, ready-to-ask questions for your next appointment whenever a biomarker falls outside the normal range.
- **Symptom & Red-Flag Triage:** Evaluates symptoms, severity, and duration with built-in emergency red-flag detection to guide users toward urgent care, a 24–48 hour doctor visit, or safe self-care.
- **Instant Demo Mode & PDF Upload:** Works out of the box with sample lab reports in the browser, with a FastAPI + `pdfplumber` backend ready for real PDF parsing.
- **Shared Interpretation Engine:** Uses a single `interpret()` module across frontend and backend so reference ranges and status logic never drift.

---

## 🛠️ Tech Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Lucide Icons, shadcn/ui-style components
- **Backend / API:** Next.js Route Handlers (`/api/analyze`) + Python FastAPI OCR microservice (`pdfplumber`)
- **Deployment:** Vercel

---

## 📁 Project Structure

```text
MediRead/
├── src/
│   ├── app/
│   │   ├── api/analyze/route.ts   # POST /api/analyze endpoint
│   │   ├── globals.css            # Tailwind & minimal neo-grid design tokens
│   │   ├── layout.tsx             # Root layout & metadata
│   │   └── page.tsx               # Main interactive user flow
│   ├── components/
│   │   ├── ui/                    # Reusable Button, Card, and Badge primitives
│   │   ├── navbar.tsx             # Sticky scroll-spy navigation
│   │   ├── upload-zone.tsx        # Drag & drop PDF upload + demo mode
│   │   ├── results.tsx            # Plain-English biomarker cards & doctor questions
│   │   ├── triage.tsx             # Red-flag & symptom triage flow
│   │   └── disclaimer-banner.tsx  # Persistent medical disclaimer
│   └── lib/
│       ├── biomarkers.ts          # Reference ranges + shared interpret() engine
│       ├── api.ts                 # Typed client API service layer
│       └── utils.ts               # Classname utilities
└── api/
    ├── main.py                    # FastAPI PDF text extraction service
    └── requirements.txt           # Python dependencies
```

---

## 🚀 Getting Started

### 1. Run the Frontend (Works immediately in Demo Mode)

```bash
git clone https://github.com
cd MediRead
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. No backend setup is required to test the sample report analysis and triage flow.

### 2. Wire Up Real PDF Parsing (Optional)

To enable live PDF text extraction via the FastAPI service:

1. **Start the Python OCR server:**
   ```bash
   cd api
   pip install -r requirements.txt
   uvicorn main:app --port 8000
   ```
2. **Configure environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   Ensure `NEXT_PUBLIC_API_URL=http://localhost:8000` is set in `.env.local`.
3. **Connect the route handler:** Forward uploaded files in `src/app/api/analyze/route.ts` to `${process.env.NEXT_PUBLIC_API_URL}/analyze` and pass the extracted values through `interpret()`.

---

## 🎨 Design Principles

- **Plain Language First:** Every medical term is paired with an immediate, easy-to-read explanation.
- **Safety by Design:** Emergency red flags take top priority, with clear disclaimers at every decision point.
- **Calm, Accessible UI:** Minimal neo-grid layout, generous whitespace, responsive mobile-first grids, and restrained status colors.
