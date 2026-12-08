// Biomarker knowledge base + interpretation engine.
// This module is shared by the Next.js route handler and the UI,
// so the frontend and backend can never disagree about ranges.

export type Status = "normal" | "borderline-lo" | "borderline-hi" | "low" | "high";

export interface BiomarkerDef {
  key: string;
  name: string;
  unit: string;
  lo: number;
  hi: number; // Infinity = only a lower bound matters (e.g. HDL)
  about: string; // plain-language meaning
  highNote: string;
  lowNote: string;
  qHigh: string; // question to ask the doctor when high
  qLow: string; // question to ask the doctor when low
}

export interface ResultRow {
  key: string;
  def: BiomarkerDef;
  value: number;
  status: Status;
  note: string; // explanation matched to the status
  question: string | null;
}

export interface ReportAnalysis {
  rows: ResultRow[];
  normalCount: number;
  flaggedCount: number;
  questions: string[];
}

export const BIOMARKERS: Record<string, BiomarkerDef> = {
  hemoglobin: { key: "hemoglobin", name: "Hemoglobin", unit: "g/dL", lo: 13, hi: 17,
    about: "The protein in red blood cells that carries oxygen from your lungs to the rest of your body.",
    highNote: "Can mean dehydration or a condition producing too many red blood cells.",
    lowNote: "A sign of anemia — your blood may be carrying less oxygen than needed.",
    qHigh: "Could this be dehydration, or should we investigate further?",
    qLow: "Do I have anemia, and should I take iron or find the underlying cause?" },
  wbc: { key: "wbc", name: "White blood cells", unit: "10³/µL", lo: 4, hi: 11,
    about: "Your immune system's soldiers — they find and fight infections.",
    highNote: "Often means your body is fighting an infection or inflammation.",
    lowNote: "Your immune defenses may be lower than usual.",
    qHigh: "Is there an infection or inflammation we should look for?",
    qLow: "Could a low count affect my ability to fight infection?" },
  platelets: { key: "platelets", name: "Platelets", unit: "10³/µL", lo: 150, hi: 410,
    about: "Tiny cell fragments that form clots to stop bleeding when you get a cut.",
    highNote: "Can point to inflammation or a bone-marrow response.",
    lowNote: "May increase bleeding or bruising tendency.",
    qHigh: "Why might my clotting cells be high?",
    qLow: "Is my bleeding risk increased at this level?" },
  glucose: { key: "glucose", name: "Fasting glucose", unit: "mg/dL", lo: 70, hi: 99,
    about: "The amount of sugar in your blood after not eating — your body's main fuel level.",
    highNote: "Repeated high values can signal pre-diabetes or diabetes.",
    lowNote: "May mean low blood sugar, which can cause shakiness or dizziness.",
    qHigh: "Should we do an HbA1c test to check for pre-diabetes?",
    qLow: "Could this be low blood sugar — what should I watch for?" },
  hba1c: { key: "hba1c", name: "HbA1c", unit: "%", lo: 4, hi: 5.7,
    about: "Your average blood sugar over the past 2–3 months — the long-term sugar memory.",
    highNote: "Above 5.7% suggests pre-diabetes; 6.5% or more suggests diabetes.",
    lowNote: "Usually not a concern on its own.",
    qHigh: "What lifestyle changes would bring my 3-month sugar average down?",
    qLow: "Usually fine — worth a routine mention at your visit." },
  cholesterol: { key: "cholesterol", name: "Total cholesterol", unit: "mg/dL", lo: 0, hi: 200,
    about: "The total fatty substance in your blood — too much can clog arteries over time.",
    highNote: "Raises long-term risk of heart attack and stroke.",
    lowNote: "Generally protective.",
    qHigh: "Should we review my heart risk and my diet?",
    qLow: "Usually fine — worth a routine mention." },
  ldl: { key: "ldl", name: "LDL cholesterol", unit: "mg/dL", lo: 0, hi: 100,
    about: "The 'bad' cholesterol that deposits in artery walls and narrows them.",
    highNote: "The main driver of artery clogging and cardiovascular risk.",
    lowNote: "Good — this is the one you want low.",
    qHigh: "Would a diet change be enough, or should we discuss medication?",
    qLow: "Great level — how do I keep it here?" },
  hdl: { key: "hdl", name: "HDL cholesterol", unit: "mg/dL", lo: 40, hi: Infinity,
    about: "The 'good' cholesterol that sweeps excess fat out of your arteries.",
    highNote: "Protective — generally the higher the better.",
    lowNote: "Less protection against artery buildup than ideal.",
    qHigh: "Ways to raise it — exercise and healthy fats help.",
    qLow: "Ways to raise it — exercise and healthy fats help." },
  triglycerides: { key: "triglycerides", name: "Triglycerides", unit: "mg/dL", lo: 0, hi: 150,
    about: "Blood fats stored for energy — high levels are linked to pancreas and heart issues.",
    highNote: "Often tied to diet, alcohol, or sugar intake.",
    lowNote: "Not usually a problem.",
    qHigh: "Could my diet or alcohol intake be driving this up?",
    qLow: "Usually fine." },
  tsh: { key: "tsh", name: "TSH (thyroid)", unit: "mIU/L", lo: 0.4, hi: 4,
    about: "A hormone signal that tells your thyroid how hard to work — a thermostat reading.",
    highNote: "A high TSH usually means an underactive thyroid.",
    lowNote: "A low TSH usually means an overactive thyroid.",
    qHigh: "Should we test thyroid hormones directly (T3 / T4)?",
    qLow: "Should we check for an overactive thyroid?" },
  creatinine: { key: "creatinine", name: "Creatinine", unit: "mg/dL", lo: 0.7, hi: 1.3,
    about: "A waste product your kidneys filter out — a key window into kidney health.",
    highNote: "Can be a sign the kidneys are under strain.",
    lowNote: "Often reflects low muscle mass; usually not a worry.",
    qHigh: "Should we check my kidney function more closely?",
    qLow: "Usually fine at this level." },
  alt: { key: "alt", name: "ALT (liver enzyme)", unit: "U/L", lo: 7, hi: 56,
    about: "An enzyme inside liver cells — it leaks into the blood when liver cells are irritated.",
    highNote: "May indicate liver strain from fat, alcohol, or medication.",
    lowNote: "Normal and expected.",
    qHigh: "Should I have a liver ultrasound or hepatitis screening?",
    qLow: "Normal — no concern." },
  ast: { key: "ast", name: "AST (liver enzyme)", unit: "U/L", lo: 10, hi: 40,
    about: "Another liver enzyme, also present in muscles — helps spot liver or muscle stress.",
    highNote: "Can rise with liver or muscle irritation.",
    lowNote: "Normal and expected.",
    qHigh: "Together with ALT — does this point to a liver cause?",
    qLow: "Normal — no concern." },
};

export const DEMO_VALUES: Record<string, number> = {
  hemoglobin: 14.2, wbc: 6.8, platelets: 265, glucose: 128, hba1c: 6.2,
  cholesterol: 186, ldl: 142, hdl: 38, triglycerides: 160, tsh: 4.8,
  creatinine: 1.0, alt: 34, ast: 26,
};

export const STATUS_LABEL: Record<Status, string> = {
  normal: "In range",
  "borderline-lo": "Slightly low",
  "borderline-hi": "Slightly high",
  low: "Low",
  high: "High",
};

export function interpret(values: Record<string, number>): ReportAnalysis {
  const rows: ResultRow[] = [];
  let normalCount = 0;

  for (const [key, value] of Object.entries(values)) {
    const def = BIOMARKERS[key];
    if (!def) continue;

    let status: Status = "normal";
    const span = def.hi === Infinity ? def.lo : def.hi - def.lo;
    const pad = span * 0.12; // "borderline" band just outside the range
    if (value < def.lo) status = value < def.lo - pad ? "low" : "borderline-lo";
    else if (value > def.hi) status = value > def.hi + pad ? "high" : "borderline-hi";

    if (status === "normal") normalCount++;

    const highSide = status === "high" || status === "borderline-hi";
    rows.push({
      key,
      def,
      value,
      status,
      note: status === "normal" ? "" : highSide ? def.highNote : def.lowNote,
      question: status === "normal" ? null : highSide ? def.qHigh : def.qLow,
    });
  }

  const order: Record<Status, number> = { normal: 0, "borderline-lo": 1, "borderline-hi": 1, low: 2, high: 2 };
  rows.sort((a, b) => order[a.status] - order[b.status]);

  return {
    rows,
    normalCount,
    flaggedCount: rows.length - normalCount,
    questions: rows.filter((r) => r.question).map((r) => `${r.question} (${r.def.name} ${r.value} ${r.def.unit})`),
  };
}
