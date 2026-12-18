import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected Work"
          subtitle="A selection of practical applications showcasing the tools and systems I work with."
        />

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--accent-primary)]/35 bg-[var(--accent-primary)]/[0.06] px-5 py-2.5 text-sm font-semibold text-[var(--accent-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/60 hover:bg-[var(--accent-primary)]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
          >
            View All Projects
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
