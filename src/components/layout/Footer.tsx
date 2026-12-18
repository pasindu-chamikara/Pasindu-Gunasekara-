"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { PERSONAL_INFO } from "@/data/portfolio";

export function Footer() {
  const [currentYear, setCurrentYear] = useState<number>(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-black/8 py-10 dark:border-white/8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            {PERSONAL_INFO.name}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {PERSONAL_INFO.title} &middot; &copy; {currentYear}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-slate-600 transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] dark:border-white/10 dark:text-slate-400"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-slate-600 transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] dark:border-white/10 dark:text-slate-400"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-black/10 px-3.5 text-xs font-medium text-slate-700 transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] dark:border-white/10 dark:text-slate-300"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
