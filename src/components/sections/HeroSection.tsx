"use client";

import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Download,
  GraduationCap,
} from "lucide-react";
import { FaJava } from "react-icons/fa";
import {
  SiFirebase,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
} from "react-icons/si";
import { PERSONAL_INFO } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

const contentVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
      delayChildren: 0.1,
      staggerChildren: 0.1,
    },
  },
};

const contentItemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export function HeroSection() {
  const [portraitError, setPortraitError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#020b14] pt-20 pb-8 text-white"
    >
      {/* Cinematic navy backdrop with a concentrated teal atmosphere. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_76%_67%,rgba(0,229,212,0.22),transparent_34%),radial-gradient(ellipse_at_92%_28%,rgba(0,126,160,0.14),transparent_30%),linear-gradient(112deg,#020b14_0%,#03111b_54%,#020b14_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(circle,rgba(0,229,212,0.8)_1px,transparent_1.7px)] [background-position:20px_16px] [background-size:137px_119px] [mask-image:linear-gradient(to_right,transparent_18%,black_48%,black_100%)]"
      />

      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { opacity: [0.45, 0.8, 0.45] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-36 top-0 -z-10 h-[34rem] w-[34rem] rounded-full bg-cyan-500/10 blur-[130px]"
      />

      <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] w-full max-w-7xl grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-5 xl:px-10">
        {/* Left Content */}
        <motion.div
          variants={contentVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          className="relative z-20 flex flex-col items-start py-8 lg:col-span-6 lg:py-0"
        >
          {/* Availability Pill + Pulse Line */}
          <motion.div
            variants={contentItemVariants}
            className="mb-8 flex items-center gap-3"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--accent-primary)]/45 bg-[#071b25]/75 px-4 py-2 text-xs font-semibold text-slate-100 shadow-[inset_0_0_20px_rgba(0,229,212,0.04)] backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              {PERSONAL_INFO.availability}
            </div>
            <svg
              viewBox="0 0 80 20"
              className="hidden h-5 w-20 text-[var(--accent-primary)] sm:block"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M0 10 H20 L25 3 L30 17 L35 6 L40 13 L45 10 H80"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>

          <motion.p
            variants={contentItemVariants}
            className="mb-2 font-mono text-sm font-medium tracking-[0.24em] text-slate-300 uppercase sm:text-base"
          >
            HELLO, I&apos;M
          </motion.p>

          <motion.h1
            variants={contentItemVariants}
            className="text-[clamp(2.7rem,5.1vw,4.15rem)] leading-[1.02] font-extrabold tracking-[-0.045em] text-white"
          >
            Pasindu{" "}
            <span className="text-gradient">Gunasekara</span>
          </motion.h1>

          <motion.p
            variants={contentItemVariants}
            className="mt-2 mb-4 text-[clamp(2.45rem,4.3vw,3.55rem)] leading-[1.06] font-bold tracking-[-0.04em] text-white"
          >
            Full Stack{" "}
            <span
              className="text-transparent"
              style={{
                WebkitTextStroke: "1.6px var(--accent-primary)",
              }}
            >
              Developer
            </span>
          </motion.p>

          <motion.p
            variants={contentItemVariants}
            className="mb-6 max-w-[34rem] text-base leading-relaxed text-slate-300 sm:text-[17px]"
          >
            {PERSONAL_INFO.intro}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            variants={contentItemVariants}
            className="mb-5 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-3 rounded-full bg-[var(--accent-primary)] px-7 py-3.5 text-sm font-bold text-slate-950 shadow-[0_8px_30px_rgba(0,229,212,0.22)] transition-all hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              View My Projects
              <ArrowRight className="h-5 w-5" />
            </a>

            <a
              href={PERSONAL_INFO.cvUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/75 bg-[#020b14]/40 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              Download CV
              <Download className="h-4 w-4" />
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={contentItemVariants}
            className="mb-7 flex items-center gap-3"
          >
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/5 bg-[#061a26]/90 text-slate-100 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/5 bg-[#061a26]/90 text-slate-100 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.existingPortfolio}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Developer Portfolio"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/5 bg-[#061a26]/90 text-slate-100 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <Code2 className="h-4 w-4" />
            </a>
          </motion.div>

          {/* Education Card */}
          <motion.div
            variants={contentItemVariants}
            className="flex w-full max-w-[33rem] items-center justify-between gap-4 rounded-2xl border border-[var(--accent-primary)]/50 bg-[#071b25]/75 px-5 py-4 shadow-[inset_0_0_24px_rgba(0,229,212,0.035)] backdrop-blur-md"
          >
            <div className="flex items-center gap-3.5">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--accent-primary)]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white sm:text-sm">
                  BSc (Hons) in Information Technology
                </p>
                <p className="text-xs font-medium text-[var(--accent-primary)]">
                  SLIIT
                </p>
              </div>
            </div>

            <div className="hidden h-8 w-px bg-black/10 sm:block dark:bg-white/10" />

            <a
              href="#education"
              className="hidden items-center gap-2 text-sm text-slate-300 transition-colors hover:text-[var(--accent-primary)] sm:inline-flex"
            >
              <span className="leading-tight">
                Building a
                <br />
                Better Tomorrow
              </span>
              <ArrowUpRight className="h-4 w-4 text-[var(--accent-primary)]" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Portrait Composition */}
        <motion.div
          initial={
            shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }
          }
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex items-end justify-center lg:col-span-6"
        >
          <div className="relative flex h-[500px] w-full max-w-[620px] items-end justify-center sm:h-[580px] lg:h-[calc(100svh-5rem)] lg:min-h-[660px] lg:max-h-[820px]">
            {/* Bright Teal Glow Behind Portrait */}
            <motion.div
              aria-hidden="true"
              animate={
                shouldReduceMotion ? undefined : { opacity: [0.65, 1, 0.65] }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-[13%] left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[100px]"
            />

            {/* Large translucent code display behind the portrait. */}
            <div
              aria-hidden="true"
              className="absolute top-[10%] right-[7%] z-0 flex h-40 w-36 rotate-[8deg] items-center justify-center rounded-[1.4rem] border border-cyan-300/20 bg-gradient-to-br from-cyan-300/15 via-slate-900/70 to-slate-950/90 shadow-[0_0_50px_rgba(0,229,212,0.13)] backdrop-blur-md sm:h-44 sm:w-40"
            >
              <Code2 className="h-14 w-14 text-cyan-400 drop-shadow-[0_0_15px_rgba(0,229,212,0.8)]" />
            </div>

            {/* Tilted orbital trails behind the portrait. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[17%] left-1/2 z-[1] h-44 w-[112%] -translate-x-1/2 -rotate-[13deg] rounded-[100%] border-[3px] border-cyan-300/80 shadow-[0_0_16px_rgba(0,229,212,0.9),inset_0_0_20px_rgba(0,229,212,0.15)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[14%] left-1/2 z-[1] h-52 w-[116%] -translate-x-1/2 -rotate-[13deg] rounded-[100%] border border-cyan-300/30"
            />

            {/* Small faceted accents add depth without competing with the copy. */}
            <div aria-hidden="true" className="absolute left-[8%] top-[25%] z-[2] h-14 w-14 rotate-45 rounded-lg border border-cyan-200/20 bg-gradient-to-br from-cyan-200/35 to-blue-900/60 shadow-[0_0_24px_rgba(0,229,212,0.16)] sm:h-20 sm:w-20" />
            <div aria-hidden="true" className="absolute bottom-[21%] left-[1%] z-[2] h-10 w-10 rotate-45 rounded-md border border-sky-200/20 bg-gradient-to-br from-sky-200/35 to-blue-950/70 shadow-[0_0_20px_rgba(32,153,220,0.2)] sm:h-14 sm:w-14" />

            {/* Portrait Cutout */}
            {!portraitError ? (
              <div className="hero-portrait-frame relative z-10 flex h-full w-full items-end justify-center">
                <img
                  src="/pasindu.png"
                  alt="Pasindu Chamikara - Full Stack Developer"
                  onError={() => setPortraitError(true)}
                  className="hero-portrait-image h-full w-full object-contain object-bottom lg:h-[138%] lg:max-w-none"
                />
              </div>
            ) : (
              <div className="glass-panel relative z-10 mb-8 flex h-[320px] w-[260px] flex-col items-center justify-center rounded-3xl p-6 text-center">
                <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-2xl border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 font-mono text-2xl font-bold text-[var(--accent-primary)]">
                  PC
                </div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {PERSONAL_INFO.name}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Place <code className="text-[var(--accent-primary)]">pasindu.png</code> in{" "}
                  <code className="text-[var(--accent-primary)]">public/images/</code>
                </p>
              </div>
            )}

            {/* Foreground silhouettes anchor the portrait into the scene. */}
            <svg
              aria-hidden="true"
              viewBox="0 0 900 190"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -bottom-1 -right-[22%] z-[15] hidden h-36 w-[125%] overflow-visible lg:block"
            >
              <defs>
                <linearGradient id="hero-rock-fill" x1="0" x2="0.8" y1="0" y2="1">
                  <stop offset="0" stopColor="#0b293b" />
                  <stop offset="0.45" stopColor="#061522" />
                  <stop offset="1" stopColor="#020811" />
                </linearGradient>
                <linearGradient id="hero-rock-edge" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0" stopColor="#12bcd1" stopOpacity="0.75" />
                  <stop offset="0.55" stopColor="#08748e" stopOpacity="0.32" />
                  <stop offset="1" stopColor="#020811" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 164 92 125l48 14 84-68 70 41 82-85 72 49 83-32 84 54 68-14 112 74v32H0Z" fill="url(#hero-rock-fill)" stroke="url(#hero-rock-edge)" strokeWidth="3" />
              <path d="m94 127 48 12 82-66 70 40m83-85 72 49 83-31 81 53m71-13 111 73" fill="none" stroke="#18b9ce" strokeOpacity="0.35" strokeWidth="3" />
              <path d="m140 139 27-30 20 4m127 0 18 18 30-7m153-42 26 9 23-8m121 40 34-4" fill="none" stroke="#37d5e8" strokeOpacity="0.26" strokeWidth="2" />
            </svg>

            {/* Floating Tech Tiles (Right Side) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="glass-panel absolute top-[36%] right-0 z-20 flex h-14 w-14 -rotate-6 items-center justify-center rounded-2xl border border-cyan-300/25 bg-[#071724]/90 shadow-[0_0_26px_rgba(0,229,212,0.16)] sm:h-[4.25rem] sm:w-[4.25rem]"
            >
              <Code2 className="h-8 w-8 text-[var(--accent-primary)]" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{
                duration: 4.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.3,
              }}
              role="img"
              aria-label="React"
              className="glass-panel absolute top-[51%] -right-1 z-20 flex h-12 w-12 rotate-6 items-center justify-center rounded-xl border border-cyan-300/25 bg-[#071724]/90 shadow-[0_0_20px_rgba(0,229,212,0.18)] sm:h-14 sm:w-14"
            >
              <SiReact className="h-6 w-6 text-[#61DAFB]" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 4.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.6,
              }}
              role="img"
              aria-label="JavaScript"
              className="glass-panel absolute top-[65%] right-1 z-20 flex h-12 w-12 -rotate-3 items-center justify-center rounded-xl border border-cyan-300/25 bg-[#071724]/90 shadow-[0_0_20px_rgba(0,229,212,0.15)] sm:h-14 sm:w-14"
            >
              <SiJavascript className="h-6 w-6 rounded-sm text-[#F7DF1E]" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{
                duration: 5.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.9,
              }}
              role="img"
              aria-label="Java"
              className="glass-panel absolute top-[78%] right-[15%] z-20 flex h-12 w-12 rotate-6 items-center justify-center rounded-xl border border-cyan-300/25 bg-[#071724]/90 shadow-[0_0_20px_rgba(0,229,212,0.15)] sm:h-14 sm:w-14"
            >
              <FaJava className="h-6 w-6 text-[#F89820]" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.2,
              }}
              role="img"
              aria-label="Spring Boot"
              className="glass-panel absolute top-[89%] right-[7%] z-20 flex h-11 w-11 -rotate-6 items-center justify-center rounded-xl border border-cyan-300/25 bg-[#071724]/90 shadow-[0_0_20px_rgba(0,229,212,0.15)] sm:h-12 sm:w-12"
            >
              <SiSpringboot className="h-5 w-5 text-[#6DB33F]" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 4.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.2,
              }}
              role="img"
              aria-label="Next.js"
              className="glass-panel absolute top-[12%] left-0 z-20 flex h-11 w-11 rotate-6 items-center justify-center rounded-xl border border-cyan-300/25 bg-[#071724]/90 shadow-[0_0_20px_rgba(0,229,212,0.15)] sm:h-12 sm:w-12"
            >
              <SiNextdotjs className="h-5 w-5 text-white sm:h-6 sm:w-6" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{
                duration: 4.6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              role="img"
              aria-label="Tailwind CSS"
              className="glass-panel absolute top-[27%] left-0 z-20 flex h-11 w-11 -rotate-6 items-center justify-center rounded-xl border border-cyan-300/25 bg-[#071724]/90 shadow-[0_0_20px_rgba(0,229,212,0.15)] sm:h-12 sm:w-12"
            >
              <SiTailwindcss className="h-5 w-5 text-[#38BDF8] sm:h-6 sm:w-6" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.8,
              }}
              role="img"
              aria-label="Python"
              className="glass-panel absolute top-[42%] left-0 z-20 flex h-11 w-11 rotate-3 items-center justify-center rounded-xl border border-cyan-300/25 bg-[#071724]/90 shadow-[0_0_20px_rgba(0,229,212,0.15)] sm:h-12 sm:w-12"
            >
              <SiPython className="h-5 w-5 text-[#FFD43B] sm:h-6 sm:w-6" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{
                duration: 4.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.1,
              }}
              role="img"
              aria-label="Node.js"
              className="glass-panel absolute top-[57%] left-0 z-20 flex h-11 w-11 -rotate-3 items-center justify-center rounded-xl border border-cyan-300/25 bg-[#071724]/90 shadow-[0_0_20px_rgba(0,229,212,0.15)] sm:h-12 sm:w-12"
            >
              <SiNodedotjs className="h-5 w-5 text-[#68A063] sm:h-6 sm:w-6" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 5.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.4,
              }}
              role="img"
              aria-label="MongoDB"
              className="glass-panel absolute top-[72%] left-0 z-20 flex h-11 w-11 rotate-6 items-center justify-center rounded-xl border border-cyan-300/25 bg-[#071724]/90 shadow-[0_0_20px_rgba(0,229,212,0.15)] sm:h-12 sm:w-12"
            >
              <SiMongodb className="h-5 w-5 text-[#47A248] sm:h-6 sm:w-6" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{
                duration: 4.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.7,
              }}
              role="img"
              aria-label="Firebase"
              className="glass-panel absolute top-[87%] left-0 z-20 flex h-11 w-11 -rotate-6 items-center justify-center rounded-xl border border-cyan-300/25 bg-[#071724]/90 shadow-[0_0_20px_rgba(0,229,212,0.15)] sm:h-12 sm:w-12"
            >
              <SiFirebase className="h-5 w-5 text-[#FFCA28] sm:h-6 sm:w-6" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
