"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/data/portfolio";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const isProjectsPage = pathname === "/projects";
  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: "-35% 0px -55% 0px",
          threshold: 0.01,
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const getNavHref = (id: string, href: string) => {
    if (!isProjectsPage) return href;
    return id === "projects" ? "/projects" : `/${href}`;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-none px-3 py-3 transition-all duration-300 sm:px-4 ${
          scrolled
            ? "glass-panel shadow-lg shadow-black/5 dark:shadow-black/30"
            : "border-x border-b border-t-0 border-white/10 bg-transparent"
        }`}
      >
        <a
          href={isProjectsPage ? "/#home" : "#home"}
          className="text-2xl font-extrabold tracking-tight text-slate-900 transition-colors hover:text-[var(--accent-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)] dark:text-white"
        >
          PASINDU<span className="text-[var(--accent-primary)]">.</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = isProjectsPage
              ? item.id === "projects"
              : activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={getNavHref(item.id, item.href)}
                  aria-current={isActive ? "page" : undefined}
                      className={`relative rounded-none px-3.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${
                    isActive
                      ? "text-[var(--accent-primary)]"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute -bottom-[1.3rem] left-3 right-3 h-[2px] rounded-full bg-[var(--accent-primary)] shadow-[0_0_10px_rgba(0,229,212,0.65)]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/60 text-slate-800 transition-colors hover:border-[var(--accent-primary)] md:hidden dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="glass-panel mx-auto mt-2 max-w-6xl rounded-2xl p-4 shadow-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = isProjectsPage
                  ? item.id === "projects"
                  : activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={getNavHref(item.id, item.href)}
                      onClick={handleNavClick}
                      aria-current={isActive ? "page" : undefined}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]"
                          : "text-slate-700 hover:bg-black/5 dark:text-slate-200 dark:hover:bg-white/5"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
