"use client";

// Triage step: emergency red flags + common symptoms + severity/duration
// -> routes to ER / see a doctor within 24-48h / self-care with monitoring.

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const RED_FLAGS = [
  "Chest pain or pressure",
  "Trouble breathing",
  "Sudden weakness or numbness",
  "Fainting or confusion",
  "Severe bleeding",
  "Signs of severe allergic reaction",
];

const SYMPTOMS = [
  "Fever",
  "Persistent cough",
  "Headache",
  "Fatigue",
  "Nausea or vomiting",
  "Skin rash",
  "Sore throat",
  "Muscle aches",
];

const SEVERITIES = ["mild", "moderate", "severe"] as const;

type Level = "er" | "doctor" | "self";

const OUTCOME: Record<Level, { title: string; reason: string; advice: string; badge: "danger" | "warning" | "success" }> = {
  er: {
    title: "Emergency — act now",
    reason: "Red-flag sign detected",
    advice:
      "Call your local emergency number or go to the nearest emergency department. Do not drive yourself if you feel faint.",
    badge: "danger",
  },
  doctor: {
    title: "See a doctor within 24–48 hours",
    reason: "Symptoms are severe, lasting, or numerous",
    advice:
      "Book a visit with your doctor or an urgent-care clinic. These symptoms deserve a professional look soon.",
    badge: "warning",
  },
  self: {
    title: "Likely self-care — monitor closely",
    reason: "Symptoms look mild and recent",
    advice:
      "Rest, fluids and over-the-counter relief are reasonable to start. Re-check within 24–48 hours.",
    badge: "success",
  },
};

function Option({
  label,
  checked,
  onChange,
  danger,
  type,
  name,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  danger?: boolean;
  type: "checkbox" | "radio";
  name?: string;
}) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-2 rounded-[10px] border px-2.5 py-2 text-sm transition-colors ${
        checked
          ? danger
            ? "border-danger bg-danger/10"
            : "border-foreground"
          : "border-border hover:border-foreground/40"
      }`}
    >
      <input
        type={type}
        name={name}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-[15px] w-[15px] accent-foreground"
      />
      {label}
    </label>
  );
}

export function Triage() {
  const [reds, setReds] = useState<string[]>([]);
  const [syms, setSyms] = useState<string[]>([]);
  const [severity, setSeverity] = useState<(typeof SEVERITIES)[number]>("mild");
  const [duration, setDuration] = useState("0");
  const [outcome, setOutcome] = useState<{ level: Level; reasons: string[] } | null>(null);

  const toggle = (list: string[], set: (v: string[]) => void, v: string, on: boolean) =>
    set(on ? [...list, v] : list.filter((x) => x !== v));

  const assess = () => {
    if (!reds.length && !syms.length) {
      setOutcome(null);
      return;
    }
    let level: Level;
    if (reds.length) level = "er";
    else if (severity === "severe" || duration === "3" || syms.length >= 4) level = "doctor";
    else level = "self";
    setOutcome({ level, reasons: reds.length ? reds : syms });
  };

  const o = outcome ? OUTCOME[outcome.level] : null;

  return (
    <div>
      <fieldset className="mb-3 rounded-xl border border-border px-3.5 py-3">
        <legend className="px-1.5 text-sm font-medium">Emergency warning signs</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {RED_FLAGS.map((s) => (
            <Option
              key={s}
              type="checkbox"
              label={s}
              danger
              checked={reds.includes(s)}
              onChange={(on) => toggle(reds, setReds, s, on)}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="mb-3 rounded-xl border border-border px-3.5 py-3">
        <legend className="px-1.5 text-sm font-medium">Common symptoms</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {SYMPTOMS.map((s) => (
            <Option
              key={s}
              type="checkbox"
              label={s}
              checked={syms.includes(s)}
              onChange={(on) => toggle(syms, setSyms, s, on)}
            />
          ))}
        </div>
      </fieldset>

      <div className="mb-3 flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-2">
          {SEVERITIES.map((s) => (
            <Option
              key={s}
              type="radio"
              name="severity"
              label={s[0].toUpperCase() + s.slice(1)}
              checked={severity === s}
              onChange={() => setSeverity(s)}
            />
          ))}
        </div>
        <select
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="rounded-[10px] border border-border bg-background px-2.5 py-2 text-sm"
        >
          <option value="0">Started today</option>
          <option value="1">1–3 days</option>
          <option value="3">More than 3 days</option>
        </select>
      </div>

      <Button onClick={assess}>Assess urgency</Button>

      {outcome && o && (
        <Card className="mt-4 p-4">
          <Badge variant={o.badge}>{o.reason}</Badge>
          <p className="mb-1 mt-2 text-xl font-medium">{o.title}</p>
          <p className="text-sm leading-6 text-muted-foreground">{o.advice}</p>
          {outcome.reasons.length > 0 && (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {outcome.reasons.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          )}
          <p className="mt-2.5 text-xs text-muted-foreground/70">
            This is general guidance, not a diagnosis. When in doubt, seek care.
          </p>
        </Card>
      )}
      {!outcome && !reds.length && !syms.length && (
        <p className="mt-3 text-sm text-muted-foreground">
          Tick any warning signs or symptoms above, then assess again.
        </p>
      )}
    </div>
  );
}
