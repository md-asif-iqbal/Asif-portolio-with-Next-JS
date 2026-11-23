"use client";

import { useEffect, useState } from "react";
import { MapPin, Download, Eye, Send, Cpu, ShieldCheck, Clock, ArrowDown, Award, Layers } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import MagneticButton from "@/components/ui/MagneticButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const ICON_MAP: Record<string, React.ElementType> = {
  Clock,
  Layers,
  Cpu,
  ShieldCheck,
  Award,
  Send,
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
      className="relative w-full overflow-hidden z-10"
    >
      {/* =========================================================================
          DESKTOP HERO (>= 1024px) - UNCHANGED IN ANY WAY
          ========================================================================= */}
      <div className="hidden lg:flex min-h-[95vh] items-center justify-center pt-28 pb-16 px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="w-full grid grid-cols-12 gap-12 items-center">
          {/* LEFT COLUMN: THE READING ZONE (7 cols) */}
          <div className="col-span-7 flex flex-col items-start text-left z-20">
            <ScrollReveal delay={0.1}>
              {/* Status Pill / Location */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#101528] border border-white/15 backdrop-blur-md mb-6 shadow-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7CF2D4] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7CF2D4]" />
                </span>
                <span className="text-xs font-medium text-[#D5DAEA] flex items-center gap-1.5 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-[#7CF2D4]" />
                  {RESUME_DATA.personal.location}
                </span>
                <span className="text-white/20">|</span>
                <span className="text-xs text-[#7CF2D4] font-medium font-mono">
                  Available for Hire
                </span>
              </div>
            </ScrollReveal>

            {/* Name Header - Solid text only */}
            <div className="mb-3 w-full">
              <h1
                className="font-bold tracking-tight text-[#F4F6FF] font-heading leading-tight"
                style={{ fontSize: "clamp(2.5rem, 6.2vw, 5.5rem)" }}
              >
                {displayText}
                <span className="inline-block w-1.5 h-8 sm:h-12 md:h-14 ml-2 bg-[#7CF2D4] animate-pulse align-middle" />
              </h1>
            </div>

            {/* Subtitle - Solid single accent */}
            <ScrollReveal delay={0.25}>
              <div className="flex flex-wrap items-center gap-2 text-2xl font-bold font-heading text-[#F4F6FF] mb-4">
                <span>SOFTWARE ENGINEER</span>
                <span className="text-[#A98BFF] font-mono">—</span>
                <span className="text-[#C9CEE0] font-normal text-lg">
                  MERN, Next.js 15 &amp; Gemini AI
                </span>
              </div>
            </ScrollReveal>

            {/* Tagline - Solid text, max 62ch */}
            <ScrollReveal delay={0.35}>
              <p className="max-reading-width text-lg text-[#D5DAEA] leading-[1.75] mb-8 font-sans">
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
                variant="outline"
                onClick={() => handleScrollTo("contact")}
                ariaLabel="Get in touch"
              >
                <Send className="w-4 h-4 text-[#7CF2D4]" />
                <span>Get in touch</span>
              </MagneticButton>

              <MagneticButton
                variant="ghost"
                href={RESUME_DATA.personal.social.resumePdf}
                download="Md_Asif_Iqbal_CV.pdf"
                ariaLabel="Download CV"
              >
                <Download className="w-4 h-4 text-[#D5DAEA]" />
                <span>Download CV</span>
              </MagneticButton>
            </ScrollReveal>

            {/* Quick Credential Badges */}
            <ScrollReveal delay={0.55} className="flex flex-wrap gap-2.5">
              {RESUME_DATA.quickBadges.map((b) => {
                const Icon = ICON_MAP[b.icon] || Clock;
                return (
                  <span
                    key={b.label}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#101528] border border-white/10 text-xs font-mono text-[#F4F6FF] min-h-[44px]"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#7CF2D4]" />
                    <span>{b.label}</span>
                  </span>
                );
              })}
            </ScrollReveal>
          </div>

          {/* RIGHT COLUMN: THE 3D ZONE (5 cols) */}
          <div className="col-span-5 h-[550px] relative pointer-events-none flex items-center justify-center">
            {/* Debug UI removed per v9.1 */}
          </div>
        </div>

        {/* Floating Scroll Indicator */}
        <button
          onClick={() => handleScrollTo("about")}
          aria-label="Scroll to About section"
          className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer text-[#D5DAEA]/60 hover:text-[#7CF2D4] transition-colors focus:outline-none"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] font-mono font-semibold">
            SCROLL
          </span>
          <ArrowDown className="w-4 h-4 animate-bounce text-[#7CF2D4]" />
        </button>
      </div>

      {/* =========================================================================
          MOBILE & TABLET HERO (< 1024px) - BALANCED, NEAR TOP, NO EMPTY VOID
          ========================================================================= */}
      <div className="lg:hidden flex flex-col justify-start min-h-[calc(100svh-64px)] pt-20 px-5 gap-5 max-w-xl mx-auto w-full">
        {/* 1. Small Label: Software Engineer · Dhaka */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#101528] border border-white/15 w-fit">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7CF2D4] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7CF2D4]" />
          </span>
          <span className="text-xs font-mono text-[#7CF2D4] font-medium">
            Software Engineer · Dhaka
          </span>
        </div>

        {/* 2. The Name: clamp(2.1rem, 9vw, 3rem), weight 700, max 2 lines */}
        <h1
          className="font-bold tracking-tight text-[#F4F6FF] font-heading leading-[1.05]"
          style={{ fontSize: "clamp(2.1rem, 9vw, 3rem)" }}
        >
          {displayText}
          <span className="inline-block w-1.5 h-7 ml-1 bg-[#7CF2D4] animate-pulse align-middle" />
        </h1>

        {/* 3. Short Tagline: 16px, max 3 lines */}
        <p className="text-base text-[#D5DAEA] leading-relaxed line-clamp-3 font-sans">
          {RESUME_DATA.personal.tagline}
        </p>

        {/* 4. Two CTAs (min height 48px, side-by-side or stacked) */}
        <div className="grid grid-cols-2 gap-3 w-full">
          <button
            onClick={() => handleScrollTo("projects")}
            className="flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] rounded-xl text-xs font-bold text-[#07080F] bg-[#7CF2D4] border-2 border-[#7CF2D4] shadow-md cursor-pointer active:scale-95 transition-transform"
          >
            <Eye className="w-4 h-4" />
            <span>See my work</span>
          </button>

          <button
            onClick={() => handleScrollTo("contact")}
            className="flex items-center justify-center gap-2 px-4 py-3 min-h-[48px] rounded-xl text-xs font-semibold text-[#F4F6FF] bg-transparent border-2 border-[#F4F6FF] cursor-pointer active:scale-95 transition-transform"
          >
            <Send className="w-4 h-4 text-[#7CF2D4]" />
            <span>Get in touch</span>
          </button>
        </div>

        {/* 5. 2x2 Grid of 4 Short Stat Chips */}
        <div className="grid grid-cols-2 gap-2.5 w-full pt-1">
          {RESUME_DATA.quickBadges.slice(0, 4).map((b) => {
            const Icon = ICON_MAP[b.icon] || Send;
            const labelText = (b as { shortLabel?: string }).shortLabel || b.label;
            return (
              <span
                key={b.label}
                className="inline-flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#101528] border border-white/10 text-[11px] sm:text-xs font-mono text-[#F4F6FF] min-h-[44px]"
              >
                <Icon className="w-3.5 h-3.5 text-[#7CF2D4] flex-shrink-0" />
                <span className="truncate">{labelText}</span>
              </span>
            );
          })}
        </div>

        {/* 6. 3D Rig Space: Container height 46svh (min 280px, max 420px), text sits above, rig below */}
        <div className="w-full h-[46svh] min-h-[280px] max-h-[420px] relative pointer-events-none flex items-center justify-center mt-2 mb-6">
          {/* WebGL HeroRig sits in background canvas right behind this viewport placeholder */}
        </div>

        {/* 7. Scroll cue ("scroll to explore") */}
        <div className="w-full flex justify-center pb-4 text-xs font-mono text-[#D5DAEA]/50 hidden sm:flex items-center gap-1.5">
          <span>scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#7CF2D4] animate-bounce" />
        </div>
      </div>
    </section>
  );
}
