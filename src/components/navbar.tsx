"use client";

// Sticky highlighted nav bar with scroll-spy: the link of the section in view
// gets a bold label + an underline bar. Horizontally scrollable at 375px.

import { useEffect, useState } from "react";

const LINKS = [
  { id: "overview", label: "Overview" },
  { id: "upload", label: "Upload" },
  { id: "results", label: "Results" },
  { id: "triage", label: "Triage" },
  { id: "disclaimer", label: "Disclaimer" },
];

export function Navbar() {
  const [active, setActive] = useState("overview");

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-0 z-40 -mx-1 flex items-center gap-1 overflow-x-auto border-b border-border bg-background px-1 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <span className="mr-3 whitespace-nowrap text-[17px] font-medium">
        Medi<span className="text-success">Read</span>
      </span>
      {LINKS.map((l) => (
        <a
          key={l.id}
          href={`#${l.id}`}
          className={`relative whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm transition-colors ${
            active === l.id
              ? "font-medium text-foreground after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {l.label}
        </a>
      ))}
    </nav>
  );
}
