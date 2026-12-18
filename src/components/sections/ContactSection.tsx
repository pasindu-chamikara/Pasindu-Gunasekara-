"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import { PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect"
          subtitle="Interested in collaborating, discussing full stack opportunities, or talking about web development? Feel free to reach out."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-panel relative overflow-hidden rounded-3xl p-8 sm:p-12"
        >
          {/* Subtle Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[var(--accent-primary)]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[var(--accent-secondary)]/12 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                Open to new projects and full stack roles.
              </h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Whether you have a question, a project idea, or an opportunity
                to share, my inbox is always open.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[var(--accent-primary)]/25 transition-all hover:-translate-y-0.5 hover:brightness-110"
                >
                  <Mail className="h-4 w-4" />
                  Send an Email
                </a>
                <a
                  href={PERSONAL_INFO.existingPortfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/60 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-[var(--accent-primary)] dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
                >
                  Previous Portfolio
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center justify-between rounded-2xl border border-black/8 bg-white/60 p-4 transition-colors hover:border-[var(--accent-primary)] dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-[var(--accent-primary)]" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-black/8 bg-white/60 p-4 transition-colors hover:border-[var(--accent-primary)] dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="flex items-center gap-3">
                  <GitHubIcon className="h-5 w-5 text-[var(--accent-primary)]" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      github.com/pasindu-chamikara
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-black/8 bg-white/60 p-4 transition-colors hover:border-[var(--accent-primary)] dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="flex items-center gap-3">
                  <LinkedInIcon className="h-5 w-5 text-[var(--accent-primary)]" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      linkedin.com/in/pasindu-chamikara
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
