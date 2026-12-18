"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";

interface ProjectBrowserProps {
  projects: ProjectItem[];
}

type ActiveCategory = ProjectCategory | "All";

export function ProjectBrowser({ projects }: ProjectBrowserProps) {
  const [activeCategory, setActiveCategory] = useState<ActiveCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories: ActiveCategory[] = [
    "All",
    ...new Set(projects.map((project) => project.category)),
  ];

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory;
      const searchableContent = [
        project.title,
        project.summary,
        project.description,
        project.category,
        project.projectType,
        project.academicYear,
        project.myContribution,
        project.status,
        ...(project.keyFeatures ?? []),
        ...project.technologies,
      ]
        .join(" ")
        .toLocaleLowerCase();

      return matchesCategory && searchableContent.includes(query);
    });
  }, [activeCategory, projects, searchQuery]);

  return (
    <>
      <div className="mb-8 flex flex-col gap-5 rounded-3xl border border-black/8 bg-black/[0.02] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between dark:border-white/8 dark:bg-white/[0.025]">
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

        <label className="relative block w-full lg:max-w-sm">
          <span className="sr-only">Search projects by name or technology</span>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search projects or technologies"
            className="h-11 w-full rounded-full border border-black/10 bg-white pr-11 pl-11 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-500 focus:border-[var(--accent-primary)]/60 focus:ring-2 focus:ring-[var(--accent-primary)]/15 dark:border-white/10 dark:bg-[#071724]/80 dark:text-white dark:placeholder:text-slate-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear project search"
              className="absolute top-1/2 right-3 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)]"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          )}
        </label>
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
            No projects match your search
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Try a different name, technology, or category.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              setSearchQuery("");
            }}
            className="mt-5 rounded-full border border-[var(--accent-primary)]/40 px-4 py-2 text-sm font-semibold text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary)]/10"
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
