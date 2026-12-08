import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MediRead — understand your lab report",
  description:
    "Upload a lab report, get every value explained in plain language, and know what to ask your doctor. Educational tool — not a diagnosis.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
