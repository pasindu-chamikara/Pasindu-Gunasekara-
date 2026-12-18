"use client";

import { motion } from "framer-motion";
import { Code2, Compass, GraduationCap, Lightbulb } from "lucide-react";
import { ABOUT_HIGHLIGHTS, PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CARD_ICONS = [GraduationCap, Code2, Compass, Lightbulb];

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering Practical, User-Focused Software"
          subtitle="Full Stack Developer & Information Technology undergraduate focused on clean architecture and reliable web applications."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Profile & Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-6"
          >
            <div>
              <div className="mb-6 flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-primary)]/10 font-mono text-lg font-bold text-[var(--accent-primary)]"
                >
                  PC
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-sm text-[var(--accent-primary)]">
                    {PERSONAL_INFO.title}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {PERSONAL_INFO.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-black/5 pt-4 dark:border-white/8">
              <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {PERSONAL_INFO.educationShort}
              </p>
            </div>
          </motion.div>

          {/* Right Column: 4 Compact Information Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = CARD_ICONS[idx % CARD_ICONS.length];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-primary)]/12 text-[var(--accent-primary)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
