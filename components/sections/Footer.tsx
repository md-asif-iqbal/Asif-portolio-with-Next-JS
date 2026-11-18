"use client";

import { useState } from "react";
import { Rocket, Sparkles } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";

export default function Footer() {
  const [isLaunching, setIsLaunching] = useState(false);

  const handleBackToTop = () => {
    setIsLaunching(true);

    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: number) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    setTimeout(() => {
      setIsLaunching(false);
    }, 1200);
  };

  return (
    <footer className="relative w-full z-10 border-t border-white/10 bg-[#07080F]/90 backdrop-blur-md py-12 px-4 sm:px-6 lg:px-8 mt-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        {/* Brand & Copyright - SOLID TEXT */}
        <div>
          <div className="flex items-center justify-center md:justify-start gap-2 mb-1.5">
            <span className="font-bold text-base text-[#F4F6FF] font-heading tracking-wide">
              {RESUME_DATA.personal.name}
            </span>
            <span className="text-[#7CF2D4]">•</span>
            <span className="text-xs font-mono text-[#C9CEE0]">Software Engineer</span>
          </div>
          <p className="text-xs text-[#C9CEE0]/70 font-sans">
            © {new Date().getFullYear()} MD. ASIF IQBAL. Built with Next.js 15, Three.js &amp; Tailwind CSS.
          </p>
        </div>

        {/* Philosophy Badge */}
        <div className="flex items-center gap-2 text-xs text-[#C9CEE0] font-mono px-4 py-2 rounded-full bg-white/5 border border-white/10 min-h-[44px]">
          <Sparkles className="w-3.5 h-3.5 text-[#7CF2D4]" />
          <span>Antigravity Physics Active // Zero-G Mode</span>
        </div>

        {/* Rocket Back-to-Top Button */}
        <div>
          <button
            onClick={handleBackToTop}
            aria-label="Launch back to top of page"
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#14182C] border border-white/15 hover:border-[#7CF2D4]/50 text-xs font-semibold text-[#F4F6FF] hover:text-[#7CF2D4] shadow-lg transition-all cursor-pointer overflow-hidden focus:outline-none"
          >
            <div
              className={`transition-transform duration-700 ${
                isLaunching ? "-translate-y-12 opacity-0" : "group-hover:-translate-y-1"
              }`}
            >
              <Rocket className="w-4 h-4 text-[#7CF2D4]" />
            </div>

            <span>Back to Orbit</span>

            {/* Flame thrust ping effect */}
            {isLaunching && (
              <span className="absolute bottom-1 left-7 w-2 h-2 rounded-full bg-[#FF8A5B] animate-ping" />
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
