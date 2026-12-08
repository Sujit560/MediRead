import { NextResponse } from "next/server";
import { interpret, DEMO_VALUES } from "@/lib/biomarkers";

// POST /api/analyze — accepts an optional PDF upload (multipart/form-data).
//
// STUB MODE: real PDF extraction lives in the FastAPI service (see /api).
// Until it is wired in, this route returns the interpretation of the demo
// values so the full frontend flow is testable end-to-end.
//
// Production wiring (see README):
//   1. Run the FastAPI service in /api (uvicorn main:app --port 8000)
//   2. Forward the uploaded file to `${process.env.NEXT_PUBLIC_API_URL}/analyze`
//   3. Interpret the returned values with `interpret(values)` from @/lib/biomarkers
export async function POST(req: Request) {
  let filename: string | null = null;
  const type = req.headers.get("content-type") ?? "";
  if (type.includes("multipart/form-data")) {
    const form = await req.formData().catch(() => null);
    const file = form?.get("file");
    if (file instanceof File) filename = file.name;
  }

  const analysis = interpret(DEMO_VALUES);
  return NextResponse.json({ ...analysis, demo: true, filename });
}
