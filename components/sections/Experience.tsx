"use client";

import { useEffect, useRef } from "react";
import {
  Calendar,
  MapPin,
  Briefcase,
  Layers,
  Activity,
  ShieldCheck,
  Cpu,
  Database,
  Lock,
  Terminal,
  TrendingUp,
  Code2,
  ChevronRight,
} from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import { ScrollReveal, HeadingReveal } from "@/components/ui/ScrollReveal";
import gsap from "gsap";

const HIGHLIGHT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Activity,
  ShieldCheck,
  Cpu,
  Database,
  Lock,
  Terminal,
  TrendingUp,
  Code2,
};

export default function Experience() {
  const lineRef = useRef<HTMLDivElement>(null);
  const experiences = RESUME_DATA.experience;

  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;

    gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: line,
          start: "top 80%",
          end: "bottom 30%",
          scrub: 0.5,
        },
      }
    );
  }, []);

  return (
    <section
      id="experience"
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Section Header */}
      <div className="mb-16 text-left">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#151A33] border border-[#7CF2D4]/40 text-xs font-semibold text-[#7CF2D4] mb-3 font-mono">
            <Briefcase className="w-3.5 h-3.5 text-[#7CF2D4]" />
            <span>CAREER TRAJECTORY</span>
          </div>
        </ScrollReveal>

        <HeadingReveal as="h2" className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F4F6FF]">
          Professional Engineering History
        </HeadingReveal>

        <ScrollReveal delay={0.15}>
          <p className="max-reading-width text-base sm:text-lg text-[#C9CEE0] mt-3 font-sans leading-[1.75]">
            3+ years delivering production software architectures across 3 high-growth tech companies.
          </p>
        </ScrollReveal>
      </div>

      {/* Vertical Path of Floating Platforms */}
      <div className="relative max-w-4xl mx-auto">
        {/* Solid connector line that draws on scroll */}
        <div
          ref={lineRef}
          className="absolute left-4 md:left-8 top-6 bottom-6 w-0.5 bg-[#7CF2D4] origin-top shadow-[0_0_12px_rgba(124,242,212,0.4)]"
          aria-hidden="true"
        />

        {/* Experience Platforms */}
        <div className="space-y-12 sm:space-y-14">
          {experiences.map((exp, idx) => (
            <div key={exp.company + exp.period} className="relative pl-12 md:pl-20">
              {/* Timeline Platform Node */}
              <div
                className="absolute left-4 md:left-8 -translate-x-1/2 top-7 z-20 flex items-center justify-center w-7 h-7 rounded-full bg-[#07080F] border-2 border-[#7CF2D4] shadow-[0_0_12px_rgba(124,242,212,0.4)]"
                aria-hidden="true"
              >
                <span className="w-2 h-2 rounded-full bg-[#7CF2D4] animate-ping" />
                <span className="absolute w-2 h-2 rounded-full bg-[#A98BFF]" />
              </div>

              {/* Floating Reading Panel */}
              <ScrollReveal delay={idx * 0.15}>
                <div className="reading-panel hover:border-[#7CF2D4]/50 transition-colors duration-300">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4 pb-4 border-b border-white/10">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#F4F6FF]">
                          {exp.company}
                        </h3>
                        {exp.current && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono uppercase bg-[#7CF2D4]/15 border border-[#7CF2D4]/40 text-[#7CF2D4]">
                            Active
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-semibold text-[#7CF2D4] font-mono">
                        {exp.role}
                      </div>
                    </div>

                    <div className="flex flex-col items-start sm:items-end text-xs text-[#C9CEE0]/80 font-mono space-y-1">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#A98BFF]" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#7CF2D4]" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Strong Role Overview Paragraph */}
                  {exp.summary && (
                    <p className="text-sm sm:text-[15px] font-medium text-[#F4F6FF]/95 mb-4 leading-relaxed border-l-2 border-[#7CF2D4] pl-3.5 py-0.5">
                      {exp.summary}
                    </p>
                  )}

                  {/* Highlights with Text-Specific Contextual Icons */}
                  <ul className="space-y-3 mb-6 text-sm text-[#C9CEE0] font-sans leading-[1.65]">
                    {exp.highlights.map((item, pIdx) => {
                      const text = typeof item === "string" ? item : item.text;
                      const iconKey = typeof item === "string" ? "ChevronRight" : item.icon;
                      const IconComp = HIGHLIGHT_ICONS[iconKey] || ChevronRight;

                      return (
                        <li key={pIdx} className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 mt-0.5 text-[#7CF2D4]">
                            <IconComp className="w-3.5 h-3.5" />
                          </div>
                          <span className="flex-1">{text}</span>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-white/5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[#F4F6FF]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
