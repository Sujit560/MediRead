// Client-side service layer.
// All UI components talk ONLY to this module — swap the internals to point at
// the FastAPI OCR service (process.env.NEXT_PUBLIC_API_URL) without touching any UI code.

import type { ReportAnalysis } from "./biomarkers";

async function post(body?: FormData): Promise<ReportAnalysis> {
  const res = await fetch("/api/analyze", { method: "POST", body: body ?? null });
  if (!res.ok) throw new Error(`Analysis request failed: ${res.status}`);
  return res.json() as Promise<ReportAnalysis>;
}

export function analyzeFile(file: File): Promise<ReportAnalysis> {
  const fd = new FormData();
  fd.append("file", file);
  return post(fd);
}

export function analyzeDemo(): Promise<ReportAnalysis> {
  return post();
}
