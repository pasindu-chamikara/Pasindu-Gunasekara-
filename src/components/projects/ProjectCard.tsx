"use client";

import type { ComponentType } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowUpRight,
  Code2,
} from "lucide-react";
import {
  SiApachemaven,
  SiAxios,
  SiBootstrap,
  SiChartdotjs,
  SiExpress,
  SiFirebase,
  SiFlask,
  SiHtml5,
  SiJavascript,
  SiMediapipe,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPython,
  SiReact,
  SiReactrouter,
  SiSpringboot,
  SiSpringsecurity,
  SiTanstack,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import type { ProjectItem } from "@/types/portfolio";

type IconComponent = ComponentType<{ className?: string }>;

const TECHNOLOGY_ICONS: Record<string, IconComponent> = {
  Java: SiOpenjdk,
  Python: SiPython,
  Flask: SiFlask,
  "Chart.js": SiChartdotjs,
  HTML: SiHtml5,
  JavaScript: SiJavascript,
  "Spring Boot": SiSpringboot,
  "Spring Security": SiSpringsecurity,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  "Tailwind CSS": SiTailwindcss,
  React: SiReact,
  Vite: SiVite,
  "React Router": SiReactrouter,
  "TanStack Query": SiTanstack,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  Mongoose: SiMongoose,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  Firebase: SiFirebase,
  MediaPipe: SiMediapipe,
  Axios: SiAxios,
  Maven: SiApachemaven,
  Bootstrap: SiBootstrap,
};

const TECHNOLOGY_COLORS: Record<string, string> = {
  Flask: "text-white",
  Python: "text-[#FFD43B]",
  "Chart.js": "text-[#FF6384]",
  Java: "text-[#F89820]",
  "Spring Boot": "text-[#6DB33F]",
  "Spring Security": "text-[#6DB33F]",
  MySQL: "text-[#4479A1]",
  MongoDB: "text-[#47A248]",
  React: "text-[#61DAFB]",
  "Tailwind CSS": "text-[#38BDF8]",
  "Next.js": "text-slate-950 dark:text-white",
  TypeScript: "text-[#3178C6]",
  Firebase: "text-[#FFCA28]",
  "Node.js": "text-[#5FA04E]",
  "Express.js": "text-slate-950 dark:text-white",
  "React Router": "text-[#F44250]",
  Vite: "text-[#646CFF]",
  "TanStack Query": "text-[#FF4154]",
};

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const primaryTechnology = project.technologies.find(
    (technology) => TECHNOLOGY_ICONS[technology],
  );
  const CoverIcon = primaryTechnology
    ? TECHNOLOGY_ICONS[primaryTechnology]
    : Code2;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.06 }}
      whileHover={{ y: -5 }}
      className="glass-panel glass-panel-hover group flex h-full flex-col overflow-hidden rounded-3xl shadow-[0_12px_42px_rgba(0,0,0,0.12)]"
    >
      <div
        className="relative aspect-[16/9] overflow-hidden border-b border-white/10"
        style={{
          backgroundImage: `radial-gradient(circle at 78% 40%, ${project.accentFrom}40, transparent 38%), linear-gradient(135deg, #0b1f30, #020b14)`,
        }}
      >
        {project.imageUrl && (
          <>
            <Image
              src={project.imageUrl}
              alt={`${project.title} project preview`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#020b14]/90 via-[#020b14]/35 to-[#020b14]/15"
            />
          </>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)] [background-size:28px_28px]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-10 -bottom-16 h-48 w-48 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-125"
          style={{ backgroundColor: `${project.accentTo}30` }}
        />

        <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/15 bg-slate-950/50 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-cyan-100 uppercase">
                {project.category}
              </span>
              {project.status && (
                <span className="rounded-full border border-amber-200/30 bg-amber-300/15 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-amber-100 uppercase">
                  {project.status}
                </span>
              )}
            </div>
            <span className="font-mono text-xs font-medium tracking-widest text-slate-300">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="flex items-end justify-between gap-4">
            <div className="max-w-[72%]">
              {project.featured && (
                <p className="mb-2 font-mono text-[10px] font-semibold tracking-[0.18em] text-[var(--accent-primary)] uppercase">
                  Featured project
                </p>
              )}
              <p className="line-clamp-2 text-sm font-medium leading-relaxed text-slate-200 sm:text-base">
                {project.summary}
              </p>
            </div>
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.07] text-[var(--accent-primary)] shadow-[0_0_34px_rgba(0,229,212,0.12)] backdrop-blur-md transition-transform duration-500 group-hover:scale-105 sm:h-[4.5rem] sm:w-[4.5rem]">
              <CoverIcon className="h-8 w-8 sm:h-9 sm:w-9" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-1.5 text-xs font-semibold tracking-wide text-[var(--accent-primary)]">
          {project.projectType}
          {project.academicYear && ` · ${project.academicYear}`}
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {project.description}
        </p>

        {project.myContribution && (
          <div className="mt-4 rounded-2xl border border-[var(--accent-primary)]/20 bg-[var(--accent-primary)]/[0.05] p-4">
            <p className="mb-1.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--accent-primary)] uppercase">
              My Contribution
            </p>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {project.myContribution}
            </p>
          </div>
        )}

        {project.keyFeatures && project.keyFeatures.length > 0 && (
          <div className="mt-5">
            <p className="mb-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase dark:text-slate-400">
              Key Areas
            </p>
            <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
              {project.keyFeatures.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-5">
          <p className="mb-2.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase dark:text-slate-400">
            Technology stack
          </p>
          <ul
            aria-label={`${project.title} technology stack`}
            className="flex min-h-[4.25rem] flex-wrap content-start gap-2"
          >
            {project.technologies.map((technology) => {
              const TechnologyIcon = TECHNOLOGY_ICONS[technology];
              return (
                <li
                  key={technology}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/8 bg-black/[0.03] px-2.5 py-1.5 text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                >
                  {TechnologyIcon && (
                    <TechnologyIcon
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 shrink-0 ${TECHNOLOGY_COLORS[technology] ?? "text-[var(--accent-primary)]"}`}
                    />
                  )}
                  <span>{technology}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {(project.liveUrl ||
          project.githubUrl ||
          project.secondaryLinks?.length) && (
          <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-black/5 pt-5 dark:border-white/8">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--accent-primary)] px-4 py-2 text-xs font-bold text-slate-950 transition-all hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
              >
                Live Demo
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] dark:border-white/10 dark:text-slate-200"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
            )}
            {project.secondaryLinks?.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] dark:border-white/10 dark:text-slate-200"
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}
