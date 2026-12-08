# MediRead — healthcare triage & report explainer

Upload a lab report PDF → every value explained in plain language → auto-generated
questions to ask your doctor → symptom triage with emergency red flags.

> **Disclaimer:** educational tool, not a diagnosis. See the in-app disclaimer.

## Quickstart

```bash
npm install
npm run dev        # http://localhost:3000
```

The app works out of the box in demo mode (sample values, no backend needed).

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS · shadcn/ui-style components
(`src/components/ui/`) · FastAPI OCR service stub (`api/`)

## Architecture

```
src/
  app/
    page.tsx                 # page composition + shared state ("use client")
    layout.tsx
    globals.css              # tailwind + design tokens
    api/analyze/route.ts     # POST /api/analyze — stub; wire to FastAPI here
  components/
    navbar.tsx               # sticky scroll-spy nav with highlighted active link
    cursor.tsx               # custom cursor (auto-disabled on touch)
    neo-background.tsx       # minimal neo grid background
    upload-zone.tsx          # drag & drop, staged progress, error state
    results.tsx              # plain-language cards + doctor questions
    triage.tsx               # red flags → ER / doctor / self-care
    disclaimer-banner.tsx
    ui/                      # button, card, badge (shadcn-style)
  lib/
    biomarkers.ts            # knowledge base + interpret() — single source of truth
    api.ts                   # client service layer (UI never fetches directly)
    utils.ts                 # cn()
api/
  main.py                    # FastAPI: PDF text extraction (pdfplumber)
  requirements.txt
```

Frontend/backend contract: UI components only call `src/lib/api.ts`; the route
handler shares `interpret()` from `src/lib/biomarkers.ts`, so ranges and status
logic can never drift between client and server.

## Wiring real PDF parsing

1. `cd api && pip install -r requirements.txt && uvicorn main:app --port 8000`
2. `cp .env.example .env.local`
3. In `src/app/api/analyze/route.ts`, forward the uploaded `File` to
   `${process.env.NEXT_PUBLIC_API_URL}/analyze` and return `interpret(values)`
   with the extracted values.

## Replacing stub UI components with the full shadcn registry

```bash
npx shadcn@latest init
npx shadcn@latest add button card badge
```

## Responsive & motion notes

- Layout single-column at 375px; nav scrolls horizontally; grids stack at `sm`.
- Sections use `scroll-mt-16` so the sticky nav never covers headings.
- Cursor effects only activate on `(hover: hover) and (pointer: fine)`.
