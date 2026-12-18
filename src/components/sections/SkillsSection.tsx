"use client";

import { motion } from "framer-motion";
import { Code2, Webhook } from "lucide-react";
import { FaJava } from "react-icons/fa";
import {
  SiCss,
  SiFirebase,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const SKILL_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  html: SiHtml5,
  css: SiCss,
  javascript: SiJavascript,
  typescript: SiTypescript,
  react: SiReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  java: FaJava,
  springboot: SiSpringboot,
  nodejs: SiNodedotjs,
  python: SiPython,
  mysql: SiMysql,
  mongodb: SiMongodb,
  firebase: SiFirebase,
  git: SiGit,
  github: SiGithub,
  api: Webhook,
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technologies I Work With"
          subtitle="A focused toolkit across frontend, backend, databases, and modern development workflows."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: catIdx * 0.08 }}
              className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7"
            >
              <div className="mb-5">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {category.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {category.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {category.items.map((skill) => {
                  const Icon = SKILL_ICON_MAP[skill.iconKey] ?? Code2;
                  return (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -3, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 350, damping: 24 }}
                      className="flex items-center gap-2.5 rounded-2xl border border-black/5 bg-white/50 px-3.5 py-2.5 text-sm font-medium text-slate-800 shadow-xs transition-colors hover:border-[var(--accent-primary)]/40 dark:border-white/8 dark:bg-white/[0.03] dark:text-slate-200"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                      <span className="truncate">{skill.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
