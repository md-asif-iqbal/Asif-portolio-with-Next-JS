"use client";

import { useState } from "react";
import Image from "next/image";
import {
  GraduationCap,
  Award,
  Languages,
  CheckCircle2,
  Calendar,
  Maximize2,
  X,
} from "lucide-react";
import { RESUME_DATA, Achievement } from "@/data/resume";
import { ScrollReveal, HeadingReveal } from "@/components/ui/ScrollReveal";

export default function Education() {
  const [selectedBadge, setSelectedBadge] = useState<Achievement | null>(null);

  const educationList = RESUME_DATA.education;
  const achievements = RESUME_DATA.achievements;
  const languages = RESUME_DATA.languages;

  return (
    <section
      id="education"
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Lightbox Modal for Certificate / Award */}
      {selectedBadge && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in"
          onClick={() => setSelectedBadge(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#0E1226] border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedBadge(null)}
              aria-label="Close certificate lightbox"
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#F4F6FF] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#F4F6FF] mb-1">
              {selectedBadge.title}
            </h3>
            <p className="text-xs text-[#7CF2D4] font-mono mb-5">
              {selectedBadge.organization} &bull; {selectedBadge.year}
            </p>
            {selectedBadge.badgeImage && (
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#07080F]">
                <Image
                  src={selectedBadge.badgeImage}
                  alt={selectedBadge.title}
                  fill
                  className="object-contain"
                />
              </div>
            )}
            <p className="text-sm sm:text-base text-[#C9CEE0] mt-5 font-sans leading-[1.75]">
              {selectedBadge.description}
            </p>
          </div>
        </div>
      )}

      {/* Section Header */}
      <div className="mb-16 text-left">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#151A33] border border-[#7CF2D4]/40 text-xs font-semibold text-[#7CF2D4] mb-3 font-mono">
            <Award className="w-3.5 h-3.5 text-[#7CF2D4]" />
            <span>CREDENTIALS &amp; RECOGNITION</span>
          </div>
        </ScrollReveal>

        <HeadingReveal as="h2" className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F4F6FF]">
          Education &amp; Achievements
        </HeadingReveal>

        <ScrollReveal delay={0.15}>
          <p className="max-reading-width text-base sm:text-lg text-[#C9CEE0] mt-3 font-sans leading-[1.75]">
            Formal software engineering training, algorithmic certifications, and competition accolades.
          </p>
        </ScrollReveal>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* LEFT COLUMN: Academic Background & Languages (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2.5 mb-2">
            <GraduationCap className="w-5 h-5 text-[#7CF2D4]" />
            <h3 className="text-xl font-bold font-heading text-[#F4F6FF]">
              Academic Background
            </h3>
          </div>

          <div className="space-y-5">
            {educationList.map((edu, idx) => (
              <ScrollReveal key={edu.degree} delay={idx * 0.12}>
                <div className="reading-panel-sm hover:border-[#7CF2D4]/50 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h4 className="text-lg font-bold font-heading text-[#F4F6FF]">
                        {edu.degree}
                      </h4>
                      <div className="text-sm text-[#7CF2D4] font-medium font-mono">
                        {edu.institution}
                      </div>
                    </div>

                    <div className="flex flex-col items-start sm:items-end text-xs font-mono text-[#C9CEE0]/80">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#A98BFF]" />
                        {edu.period}
                      </span>
                      {edu.grade && (
                        <span className="text-[#FF8A5B] font-bold mt-0.5">
                          {edu.grade}
                        </span>
                      )}
                    </div>
                  </div>

                  {edu.major && (
                    <div className="text-xs font-mono text-[#A98BFF] mb-2">
                      Major: {edu.major}
                    </div>
                  )}

                  <p className="text-sm text-[#C9CEE0] font-sans leading-[1.75] pt-2 border-t border-white/5">
                    {edu.details}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Languages Panel */}
          <ScrollReveal delay={0.3}>
            <div className="reading-panel-sm mt-6">
              <div className="flex items-center gap-2.5 mb-4">
                <Languages className="w-5 h-5 text-[#A98BFF]" />
                <h4 className="text-base font-bold font-heading text-[#F4F6FF]">
                  Languages &amp; Fluency
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-sm font-bold text-[#F4F6FF]">
                        {lang.name}
                      </div>
                      <div className="text-xs text-[#7CF2D4] font-mono">
                        {lang.proficiency}
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#7CF2D4]" />
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* RIGHT COLUMN: Honors & Certifications (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center gap-2.5 mb-2">
            <Award className="w-5 h-5 text-[#A98BFF]" />
            <h3 className="text-xl font-bold font-heading text-[#F4F6FF]">
              Honors &amp; Certifications
            </h3>
          </div>

          <div className="space-y-4">
            {achievements.map((ach, idx) => (
              <ScrollReveal key={ach.title} delay={idx * 0.12}>
                <div
                  onClick={() => setSelectedBadge(ach)}
                  className="reading-panel-sm hover:border-[#A98BFF]/50 cursor-pointer group transition-all"
                >
                  <div className="flex items-start gap-4">
                    {/* Badge Thumbnail */}
                    {ach.badgeImage && (
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-white/15 bg-[#07080F] flex-shrink-0 group-hover:scale-105 transition-transform">
                        <Image
                          src={ach.badgeImage}
                          alt={ach.title}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/30 group-hover:opacity-0 transition-opacity flex items-center justify-center">
                          <Maximize2 className="w-3.5 h-3.5 text-white/80" />
                        </div>
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="text-[10px] font-mono uppercase text-[#7CF2D4] tracking-wider">
                          {ach.year}
                        </span>
                        <span className="text-[10px] font-mono text-white/40 group-hover:text-[#7CF2D4] transition-colors">
                          Inspect ↗
                        </span>
                      </div>
                      <h4 className="text-sm sm:text-base font-bold font-heading text-[#F4F6FF] group-hover:text-[#A98BFF] transition-colors leading-snug mb-1">
                        {ach.title}
                      </h4>
                      <p className="text-xs text-[#C9CEE0]/80 font-sans line-clamp-2 leading-[1.6]">
                        {ach.description}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
