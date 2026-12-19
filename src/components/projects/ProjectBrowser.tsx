"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";

interface ProjectBrowserProps {
  projects: ProjectItem[];
}

type ActiveCategory = ProjectCategory | "All";

export function ProjectBrowser({ projects }: ProjectBrowserProps) {
  const [activeCategory, setActiveCategory] = useState<ActiveCategory>("All");

  const categories: ActiveCategory[] = [
    "All",
    ...new Set(projects.map((project) => project.category)),
  ];

  const filteredProjects = useMemo(() => {
    return projects.filter(
      (project) =>
        activeCategory === "All" || project.category === activeCategory,
    );
  }, [activeCategory, projects]);

  return (
    <>
      <div className="mb-8 rounded-3xl border border-black/8 bg-black/[0.02] p-4 sm:p-5 dark:border-white/8 dark:bg-white/[0.025]">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-10 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${
                  isActive
                    ? "border-[var(--accent-primary)]/50 bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]"
                    : "border-black/10 bg-white/70 text-slate-700 hover:border-[var(--accent-primary)]/40 hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mb-5 text-sm text-slate-600 dark:text-slate-400" aria-live="polite">
        Showing {filteredProjects.length}{" "}
        {filteredProjects.length === 1 ? "project" : "projects"}
      </p>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-black/10 bg-black/[0.02] px-6 py-14 text-center dark:border-white/10 dark:bg-white/[0.025]">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            No projects in this category
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Try selecting a different category.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory("All")}
            className="mt-5 rounded-full border border-[var(--accent-primary)]/40 px-4 py-2 text-sm font-semibold text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary)]/10"
          >
            Show all projects
          </button>
        </div>
      )}
    </>
  );
}
