"use client";

// Upload step: drag & drop / browse, staged progress, error state, demo mode.
// Talks to the backend ONLY through src/lib/api.ts.

import { useCallback, useRef, useState } from "react";
import { UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { analyzeDemo, analyzeFile } from "@/lib/api";
import type { ReportAnalysis } from "@/lib/biomarkers";

const STEPS = [
  "File received",
  "Extracting values",
  "Checking against reference ranges",
  "Writing plain-English summary",
];

interface Props {
  onAnalyzed: (analysis: ReportAnalysis, source: string) => void;
}

export function UploadZone({ onAnalyzed }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [step, setStep] = useState(-1); // -1 idle, 0..3 in progress, 4 done
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(
    async (f: File | null) => {
      setError(null);
      setStep(0);
      const timers = STEPS.map((_, i) => setTimeout(() => setStep(i + 1), 400 + i * 750));
      try {
        const analysis = f ? await analyzeFile(f) : await analyzeDemo();
        await new Promise((r) => setTimeout(r, 400 + STEPS.length * 750));
        timers.forEach(clearTimeout);
        setStep(4);
        onAnalyzed(analysis, f ? `Uploaded: ${f.name}` : "Demo report (sample values)");
      } catch (e) {
        timers.forEach(clearTimeout);
        setStep(-1);
        setError("Analysis failed — please try again or use demo data.");
      }
    },
    [onAnalyzed]
  );

  const pick = useCallback(
    (f: File | undefined | null) => {
      if (!f) return;
      if (f.size === 0) {
        setError("That file looks empty — try a different report or use demo data.");
        return;
      }
      setError(null);
      setFile(f);
    },
    []
  );

  const busy = step >= 0 && step < 4;

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        data-cursor
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          pick(e.dataTransfer.files?.[0]);
        }}
        className={`cursor-pointer rounded-xl border-[1.5px] border-dashed px-4 py-8 text-center transition-colors ${
          dragging ? "border-foreground bg-muted" : "border-border hover:border-foreground/60"
        }`}
      >
        <UploadCloud className="mx-auto mb-2 h-6 w-6 text-muted-foreground" />
        <p className="mb-1 text-[16px] font-medium">
          {file ? file.name : "Drag your report here, or click to browse"}
        </p>
        <p className="text-sm text-muted-foreground">
          Accepts PDF — the prototype simulates extraction and loads demo values
        </p>
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.txt,.csv"
          className="hidden"
          onChange={(e) => pick(e.target.files?.[0])}
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <Button disabled={busy} onClick={() => run(file)}>
          Analyze report
        </Button>
        <Button variant="outline" disabled={busy} onClick={() => run(null)}>
          Use demo data instead
        </Button>
      </div>

      <ol className={`mt-4 list-none space-y-1.5 p-0 ${step < 0 ? "hidden" : "block"}`}>
        {STEPS.map((label, i) => (
          <li
            key={label}
            className={`flex items-center gap-2.5 text-sm transition-colors ${
              step > i
                ? "text-success"
                : step === i
                  ? "text-foreground"
                  : "text-muted-foreground/60"
            }`}
          >
            <span
              className={`h-[18px] w-[18px] flex-none rounded-full border-[1.5px] ${
                step > i
                  ? "border-success bg-success"
                  : step === i
                    ? "animate-spin border-foreground border-t-transparent"
                    : "border-border"
              }`}
            />
            {label}
          </li>
        ))}
      </ol>

      {error && (
        <div className="mt-3 rounded-[10px] border border-danger/40 bg-danger/10 px-3.5 py-3 text-sm text-danger">
          {error}
        </div>
      )}
    </div>
  );
}
