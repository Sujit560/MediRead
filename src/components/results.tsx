"use client";

// Results step: one plain-language card per biomarker, status badges,
// and an auto-generated "questions to ask your doctor" panel.

import { AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { STATUS_LABEL, type ReportAnalysis, type Status } from "@/lib/biomarkers";

const badgeVariant: Record<Status, "success" | "warning" | "danger"> = {
  normal: "success",
  "borderline-lo": "warning",
  "borderline-hi": "warning",
  low: "danger",
  high: "danger",
};

export function Results({ analysis, source }: { analysis: ReportAnalysis; source: string }) {
  return (
    <div>
      <p className="mb-3 text-sm text-muted-foreground">{source}</p>
      <div className="mb-4 flex flex-wrap gap-2">
        <Badge variant="success">{analysis.normalCount} in normal range</Badge>
        <Badge variant="danger">{analysis.flaggedCount} worth discussing</Badge>
      </div>

      <div className="space-y-3">
        {analysis.rows.map((row) => (
          <Card key={row.key} className="p-4">
            <CardHeader>
              <CardTitle>{row.def.name}</CardTitle>
              <Badge variant={badgeVariant[row.status]}>{STATUS_LABEL[row.status]}</Badge>
            </CardHeader>
            <CardContent>
              <p className="mt-1.5 text-[26px] font-medium leading-8 tabular-nums">
                {row.value}{" "}
                <small className="text-[13px] font-normal text-muted-foreground">
                  {row.def.unit}
                </small>
                <span className="ml-2 align-middle text-xs font-normal text-muted-foreground">
                  typical {row.def.hi === Infinity ? `above ${row.def.lo}` : `${row.def.lo}–${row.def.hi}`}{" "}
                  {row.def.unit}
                </span>
              </p>
              <p className="mt-1.5 text-[13px] leading-5 text-muted-foreground">{row.def.about}</p>
              {row.note && (
                <p className="mt-1.5 text-[13px] leading-5 text-muted-foreground">{row.note}</p>
              )}
              {row.question && (
                <p className="mt-2 rounded-lg bg-warning/15 px-2.5 py-2 text-[13px] leading-5">
                  <span className="font-medium">Ask your doctor:</span> {row.question}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-3 p-4">
        <CardHeader>
          <CardTitle>Questions to ask your doctor</CardTitle>
          <Badge variant="warning">
            {analysis.questions.length} {analysis.questions.length === 1 ? "question" : "questions"}
          </Badge>
        </CardHeader>
        <CardContent>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm">
            {analysis.questions.length ? (
              analysis.questions.map((q, i) => <li key={i}>{q}</li>)
            ) : (
              <li>Nothing to raise — great result. Still review it with your doctor.</li>
            )}
          </ol>
        </CardContent>
      </Card>

      <div className="mt-4 flex gap-2.5 rounded-[10px] border border-warning/40 bg-warning/15 px-3.5 py-3 text-[13px] leading-5">
        <AlertTriangle className="mt-0.5 h-4 w-4 flex-none text-warning" />
        <div>
          These explanations are general and ranges vary by lab, age and sex. Only your
          doctor can interpret your results in context.
        </div>
      </div>
    </div>
  );
}
