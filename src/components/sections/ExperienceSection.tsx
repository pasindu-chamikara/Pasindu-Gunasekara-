"use client";

import { motion } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Industry Experience"
          subtitle="Hands-on full stack development experience in a collaborative remote environment."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-transparent sm:left-3.5"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={`${exp.company}-${idx}`}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="glass-panel glass-panel-hover relative rounded-3xl p-6 sm:p-8"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-8 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent-primary)] ring-4 ring-[var(--bg-primary)] sm:-left-[34px]"
                />

                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="mb-1 flex items-center gap-2 text-xs font-semibold tracking-wider text-[var(--accent-primary)] uppercase">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{exp.type}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                      {exp.position}
                    </h3>
                    <p className="text-base font-medium text-slate-700 dark:text-slate-300">
                      {exp.company}
                    </p>
                  </div>

                  <span className="rounded-full border border-black/10 bg-black/5 px-3.5 py-1 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                    {exp.period}
                  </span>
                </div>

                <p className="mb-5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {exp.description}
                </p>

                <ul className="mb-6 space-y-2.5">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary)]/10 px-3 py-1 text-xs font-medium text-[var(--accent-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
