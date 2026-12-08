"use client";

// Page composition + shared state. Sections carry ids that the scroll-spy
// navbar links to; results appear here once an analysis completes.

import { useCallback, useState } from "react";
import { Cursor } from "@/components/cursor";
import { Navbar } from "@/components/navbar";
import { NeoBackground } from "@/components/neo-background";
import { DisclaimerBanner } from "@/components/disclaimer-banner";
import { Results } from "@/components/results";
import { Triage } from "@/components/triage";
import { UploadZone } from "@/components/upload-zone";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import type { ReportAnalysis } from "@/lib/biomarkers";

const FEATURES = [
  {
    title: "Simple explanations",
    body: "Every test result translated from medical jargon into everyday words.",
  },
  {
    title: "Doctor questions",
    body: "Values worth discussing are turned into ready-made questions for your visit.",
  },
  {
    title: "Instant triage",
    body: "Check symptoms against emergency warning signs to decide how urgent care is.",
  },
];

export default function Home() {
  const [analysis, setAnalysis] = useState<ReportAnalysis | null>(null);
  const [source, setSource] = useState("");

  const onAnalyzed = useCallback((a: ReportAnalysis, src: string) => {
    setAnalysis(a);
    setSource(src);
    requestAnimationFrame(() =>
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth" })
    );
  }, []);

  return (
    <div className="relative min-h-screen font-sans">
      <NeoBackground />
      <Cursor />
      <div className="relative z-10 mx-auto max-w-[660px] px-4 pb-16">
        <Navbar />

        <section id="overview" className="scroll-mt-16 pt-9">
          <h1 className="mb-2 text-[32px] font-medium leading-[1.15] tracking-normal sm:text-4xl">
            Understand your lab report in plain language.
          </h1>
          <p className="mb-5 text-[15px] text-muted-foreground">
            Upload a report, get every value explained simply, and know exactly what to ask
            your doctor.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {FEATURES.map((f) => (
              <Card key={f.title} className="p-4">
                <CardHeader className="!p-0 block">
                  <CardTitle>{f.title}</CardTitle>
                </CardHeader>
                <CardDescription className="mt-1 text-[13px]">{f.body}</CardDescription>
              </Card>
            ))}
          </div>
          <DisclaimerBanner>
            <span className="font-medium">Important:</span> MediRead is an educational explainer,
            not a medical device. It does not diagnose, treat, or replace a doctor. Always
            confirm results with a qualified clinician.
          </DisclaimerBanner>
          <Button onClick={() => document.getElementById("upload")?.scrollIntoView({ behavior: "smooth" })}>
            Try with a demo report
          </Button>
        </section>

        <section id="upload" className="scroll-mt-16 pt-9">
          <h2 className="mb-1 text-xl font-medium">1 · Upload your report</h2>
          <p className="mb-5 text-[15px] text-muted-foreground">
            Drop a lab PDF below. In this prototype the parser runs in demo mode and fills in a
            sample report.
          </p>
          <UploadZone onAnalyzed={onAnalyzed} />
        </section>

        {analysis && (
          <section id="results" className="scroll-mt-16 pt-9">
            <h2 className="mb-1 text-xl font-medium">2 · Your report, explained</h2>
            <Results analysis={analysis} source={source} />
          </section>
        )}

        <section id="triage" className="scroll-mt-16 pt-9">
          <h2 className="mb-1 text-xl font-medium">3 · Symptom triage</h2>
          <p className="mb-5 text-[15px] text-muted-foreground">
            Tick what applies to get a care-urgency suggestion — from self-care to emergency.
          </p>
          <Triage />
        </section>

        <section id="disclaimer" className="scroll-mt-16 pt-9">
          <h2 className="mb-1 text-xl font-medium">4 · Disclaimer</h2>
          <p className="mb-5 text-[15px] text-muted-foreground">Please read before using MediRead.</p>
          <Card className="p-4">
            <p className="mb-2.5 text-sm leading-6 text-muted-foreground">
              MediRead provides general educational information only. It is not a medical
              diagnosis, does not constitute medical advice, and is not a substitute for
              professional healthcare. Reference ranges shown are typical adult values and differ
              between laboratories, ages and sexes. Never ignore professional medical advice,
              avoid seeking it, or start, stop or change any medication because of this tool. If
              you think you may have a medical emergency, call your local emergency number
              immediately.
            </p>
            <p className="text-sm leading-6 text-muted-foreground">
              By using this prototype you acknowledge that you use it at your own risk.
            </p>
          </Card>
        </section>

        <footer className="mt-12 border-t border-border pt-4 text-xs text-muted-foreground/70">
          MediRead · educational prototype · not a diagnosis · data never leaves this page
        </footer>
      </div>
    </div>
  );
}
