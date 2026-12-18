"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HeroScene = dynamic(() => import("@/components/3d/HeroScene"), {
  ssr: false,
  loading: () => <HeroFallback />,
});

function HeroFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-hidden="true"
    >
      <div className="relative h-64 w-64 sm:h-80 sm:w-80">
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[var(--accent-primary)]/30 via-[var(--accent-secondary)]/20 to-transparent blur-2xl" />
        <div className="absolute inset-6 rounded-full border border-[var(--accent-primary)]/30" />
        <div className="absolute inset-12 rounded-full border border-[var(--accent-secondary)]/30" />
        <div className="absolute inset-20 rounded-3xl rotate-12 border border-white/15 bg-gradient-to-br from-[var(--accent-primary)]/20 to-[var(--accent-secondary)]/20 backdrop-blur-md" />
      </div>
    </div>
  );
}

export function HeroCanvasWrapper() {
  const [shouldRender3D, setShouldRender3D] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isSmallScreen = window.innerWidth < 640;

    if (!prefersReducedMotion && !isSmallScreen) {
      setShouldRender3D(true);
    }
  }, []);

  if (!shouldRender3D) {
    return <HeroFallback />;
  }

  return <HeroScene />;
}
