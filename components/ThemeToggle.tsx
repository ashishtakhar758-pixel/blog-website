"use client";

import { Moon, Sun } from "lucide-react";
import { useState } from "react";

export function ThemeToggle() {
  const [isDimmed, setIsDimmed] = useState(false);

  return (
    <button
      type="button"
      className="rounded-full border border-white/15 p-2 text-slate-300 transition hover:border-cyan-300/60 hover:text-cyan-200"
      aria-label={isDimmed ? "Use dark theme" : "Dim theme"}
      onClick={() => {
        setIsDimmed((dimmed) => {
          document.documentElement.classList.toggle("dimmed", !dimmed);
          return !dimmed;
        });
      }}
    >
      {isDimmed ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
