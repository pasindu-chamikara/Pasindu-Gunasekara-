import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectBrowser } from "@/components/projects/ProjectBrowser";
import { ALL_PROJECTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects | Pasindu Gunasekara",
  description:
    "Browse Pasindu's personal, university, internship, and web application projects.",
};

export default function ProjectsPage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="relative isolate overflow-hidden pb-24 pt-28 sm:pt-36">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_76%_0%,rgba(0,229,212,0.12),transparent_38%)]"
          />
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Link
              href="/#home"
              className="mb-9 inline-flex min-h-10 items-center gap-2 rounded-full border border-black/10 bg-black/[0.02] px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-[var(--accent-primary)]/50 hover:text-[var(--accent-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Back to Home
            </Link>

            <div className="mb-10 max-w-3xl">
              <p className="mb-3 font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent-primary)] uppercase">
                Portfolio / Projects
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                All Projects
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
                A closer look at applications and concepts built with the
                frameworks, databases, and tools in my portfolio.
              </p>
            </div>

            <ProjectBrowser projects={ALL_PROJECTS} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
