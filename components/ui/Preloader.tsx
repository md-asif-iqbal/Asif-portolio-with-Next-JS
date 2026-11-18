"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [percent, setPercent] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setRemoved(true);
      return;
    }

    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsDone(true), 150);
          setTimeout(() => setRemoved(true), 1100);
          return 100;
        }
        // Accelerate towards the end
        const jump = Math.max(2, Math.floor((100 - prev) * 0.15));
        return Math.min(100, prev + jump);
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  if (removed) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#07080F] transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isDone ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="relative flex flex-col items-center">
        {/* Particle / Orb Assembly Visual */}
        <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-[#7CF2D4]/20 animate-ping opacity-40" />
          <div className="absolute inset-2 rounded-full border border-dashed border-[#A98BFF]/40 animate-spin [animation-duration:12s]" />
          <div className="absolute inset-5 rounded-full border border-[#7CF2D4]/50 animate-spin [animation-duration:6s] [animation-direction:reverse]" />
          <div className="w-4 h-4 rounded-full bg-[#7CF2D4] shadow-[0_0_20px_#7CF2D4]" />
        </div>

        {/* Counter */}
        <div className="font-heading text-4xl sm:text-5xl font-black text-[#F4F6FF] tracking-tighter mb-2">
          {percent}
          <span className="text-sm font-mono text-[#7CF2D4] ml-1">%</span>
        </div>

        <div className="text-xs font-mono tracking-[0.25em] uppercase text-[#C9CEE0]/70">
          INITIALIZING ZERO-G PROTOCOL
        </div>

        {/* Progress line */}
        <div className="w-48 h-1 bg-white/10 rounded-full mt-4 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#7CF2D4] to-[#A98BFF] transition-all duration-75"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
