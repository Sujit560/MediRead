# MediRead — product outline

## Purpose
Turn intimidating lab reports into plain-language explanations and give people a
calm, safe first read before they talk to a doctor.

## Flow
1. **Overview** — what the app does + persistent not-a-diagnosis disclaimer.
2. **Upload** — drag & drop or browse a lab PDF; staged parsing progress; demo mode.
3. **Results** — per-biomarker plain-English card (value, typical range, status
   badge, meaning); flagged values become ready-made doctor questions.
4. **Triage** — emergency red flags + symptoms/severity/duration → ER / doctor in
   24–48h / self-care guidance.
5. **Disclaimer** — full legal disclaimer, acknowledged by use.

## Design principles
- Plain language first: no jargon without an immediate plain-English gloss.
- Safety by design: red flags always win; disclaimers at every decision point.
- Calm UI: minimal neo grid, lots of whitespace, two font weights, restrained color
  used only for status.

## Status model
normal · slightly low/high (borderline) · low/high — computed in one shared
`interpret()` used by both frontend and backend.
