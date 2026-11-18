"use client";

import { useEffect, useState } from "react";
import { Sparkles, MapPin, Download, Eye, Zap, Cpu, ShieldCheck, Clock, ArrowDown } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import MagneticButton from "@/components/ui/MagneticButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const ICON_MAP: Record<string, React.ElementType> = {
  Clock,
  Zap,
  Cpu,
  ShieldCheck,
};

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const fullName = RESUME_DATA.personal.name;

  // Typewriter effect for name
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayText(fullName.slice(0, index + 1));
      index++;
      if (index >= fullName.length) {
        clearInterval(interval);
      }
    }, 65);

    return () => clearInterval(interval);
  }, [fullName]);

  const handleScrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      const lenis = (window as unknown as { __lenis?: { scrollTo: (target: Element) => void } }).__lenis;
      if (lenis) {
        lenis.scrollTo(target);
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-[95vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* LEFT COLUMN: THE READING ZONE (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left z-20">
          <ScrollReveal delay={0.1}>
            {/* Status Pill / Location */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14182C] border border-white/15 backdrop-blur-md mb-6 shadow-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7CF2D4] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7CF2D4]" />
              </span>
              <span className="text-xs font-medium text-[#C9CEE0] flex items-center gap-1.5 font-mono">
                <MapPin className="w-3.5 h-3.5 text-[#7CF2D4]" />
                {RESUME_DATA.personal.location}
              </span>
              <span className="text-white/20">|</span>
              <span className="text-xs text-[#7CF2D4] font-medium font-mono">
                Available for Hire
              </span>
            </div>
          </ScrollReveal>

          {/* Name Header - SOLID COLOR, NO GRADIENT TEXT */}
          <div className="mb-3 w-full">
            <h1
              className="font-bold tracking-tight text-[#F4F6FF] font-heading leading-tight"
              style={{ fontSize: "clamp(2.5rem, 6.2vw, 5.5rem)" }}
            >
              {displayText}
              <span className="inline-block w-1.5 h-8 sm:h-12 md:h-14 ml-2 bg-[#7CF2D4] animate-pulse align-middle" />
            </h1>
          </div>

          {/* Subtitle - SOLID COLOR */}
          <ScrollReveal delay={0.25}>
            <div className="flex flex-wrap items-center gap-2 text-lg sm:text-xl md:text-2xl font-bold font-heading text-[#F4F6FF] mb-4">
              <span>SOFTWARE ENGINEER</span>
              <span className="text-[#A98BFF] font-mono">—</span>
              <span className="text-[#C9CEE0] font-normal text-base sm:text-lg">
                MERN, Next.js 15 &amp; Gemini AI
              </span>
            </div>
          </ScrollReveal>

          {/* Tagline - SOLID COLOR, MAX 62CH */}
          <ScrollReveal delay={0.35}>
            <p className="max-reading-width text-base sm:text-lg text-[#C9CEE0] leading-[1.75] mb-8 font-sans">
              {RESUME_DATA.personal.tagline}
            </p>
          </ScrollReveal>

          {/* Action CTAs - Magnetic Buttons */}
          <ScrollReveal delay={0.45} className="flex flex-wrap items-center gap-4 mb-10">
            <MagneticButton
              variant="primary"
              onClick={() => handleScrollTo("projects")}
              ariaLabel="See my work"
            >
              <Eye className="w-4 h-4 text-[#07080F]" />
              <span>See my work</span>
            </MagneticButton>

            <MagneticButton
              variant="rotating-border"
              onClick={() => handleScrollTo("contact")}
              ariaLabel="Get in touch"
            >
              <Sparkles className="w-4 h-4 text-[#7CF2D4]" />
              <span>Get in touch</span>
            </MagneticButton>

            <MagneticButton
              variant="ghost"
              href={RESUME_DATA.personal.social.resumePdf}
              download="Md_Asif_Iqbal_CV.pdf"
              ariaLabel="Download CV"
            >
              <Download className="w-4 h-4 text-[#C9CEE0]" />
              <span>Download CV</span>
            </MagneticButton>
          </ScrollReveal>

          {/* Quick Credential Badges - ALL EMOJI REPLACED WITH LUCIDE ICONS */}
          <ScrollReveal delay={0.55} className="flex flex-wrap gap-2.5">
            {RESUME_DATA.quickBadges.map((b) => {
              const Icon = ICON_MAP[b.icon] || Sparkles;
              return (
                <span
                  key={b.label}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0E1226]/90 border border-white/10 text-xs font-mono text-[#F4F6FF] min-h-[44px]"
                >
                  <Icon className="w-3.5 h-3.5 text-[#7CF2D4]" />
                  <span>{b.label}</span>
                </span>
              );
            })}
          </ScrollReveal>
        </div>

        {/* RIGHT COLUMN: THE 3D ZONE (5 cols) */}
        {/* On desktop, the 3D scene renders the refined glass icosahedron here */}
        <div className="lg:col-span-5 h-[340px] sm:h-[450px] lg:h-[550px] relative pointer-events-none flex items-center justify-center">
          <div className="text-right text-[11px] font-mono text-[#C9CEE0]/40 absolute top-4 right-4 hidden lg:block">
            {"// 3D ORBITAL ZONE //"}
          </div>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <button
        onClick={() => handleScrollTo("about")}
        aria-label="Scroll to About section"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer text-[#C9CEE0]/60 hover:text-[#7CF2D4] transition-colors focus:outline-none"
      >
        <span className="text-[10px] uppercase tracking-[0.25em] font-mono font-semibold">
          SCROLL
        </span>
        <ArrowDown className="w-4 h-4 animate-bounce text-[#7CF2D4]" />
      </button>
    </section>
  );
}
