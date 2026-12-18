"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="h-10 w-24 rounded-full border border-black/10 dark:border-white/15"
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-10 items-center gap-1 rounded-full border border-black/10 bg-white/50 px-1.5 text-slate-800 transition-colors hover:border-[var(--accent-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] dark:border-white/15 dark:bg-white/[0.03] dark:text-slate-100"
    >
      <span className={`inline-flex h-7 w-9 items-center justify-center rounded-full transition-colors ${!isDark ? "bg-white/90 text-slate-900 shadow-sm" : "text-slate-300"}`}>
        <Sun className="h-4 w-4" />
      </span>
      <span className={`inline-flex h-7 w-9 items-center justify-center rounded-full transition-colors ${isDark ? "bg-white/10 text-white shadow-sm" : "text-slate-500"}`}>
        <Moon className="h-4 w-4" />
      </span>
    </button>
  );
}
