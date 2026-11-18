"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import {
  GraduationCap,
  Award,
  Languages,
  Sparkles,
  CheckCircle2,
  Calendar,
  Maximize2,
  X,
} from "lucide-react";
import { RESUME_DATA, Achievement } from "@/data/resume";
import TiltCard from "@/components/ui/TiltCard";

export default function Education() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [selectedBadge, setSelectedBadge] = useState<Achievement | null>(null);

  const educationList = RESUME_DATA.education;
  const achievements = RESUME_DATA.achievements;
  const languages = RESUME_DATA.languages;

  return (
    <section
      id="education"
      ref={containerRef}
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Lightbox Modal for Certificate / Award */}
      {selectedBadge && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in"
          onClick={() => setSelectedBadge(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#0E1226] border border-white/20 rounded-2xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedBadge(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold font-heading text-[#F4F6FF] mb-1">
              {selectedBadge.title}
            </h3>
            <p className="text-xs text-[#7CF2D4] font-mono mb-4">
              {selectedBadge.organization} &bull; {selectedBadge.year}
            </p>
            {selectedBadge.badgeImage && (
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-white/10 bg-[#07080F]">
                <Image
                  src={selectedBadge.badgeImage}
                  alt={selectedBadge.title}
                  fill
                  className="object-contain"
                />
              </div>
            )}
            <p className="text-sm text-[#C9CEE0] mt-4 font-sans leading-relaxed">
              {selectedBadge.description}
            </p>
          </div>
        </div>
      )}

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14182C] border border-[#A98BFF]/30 text-xs font-semibold text-[#A98BFF] mb-4"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>CREDENTIALS &amp; RECOGNITION</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading mb-4 text-[#F4F6FF]"
        >
          Education &amp; <span className="text-gradient">Achievements</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-[#C9CEE0] font-sans"
        >
          Formal software engineering training, algorithmic certifications, and competition accolades.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Education (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2.5 mb-2">
            <GraduationCap className="w-5 h-5 text-[#7CF2D4]" />
            <h3 className="text-xl font-bold font-heading text-[#F4F6FF]">
              Academic Background
            </h3>
          </div>

          <div className="space-y-5">
            {educationList.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
              >
                <TiltCard
                  floatingAnimation="slight"
                  className="p-6 border border-white/10 hover:border-[#7CF2D4]/40 bg-[#14182C]/80"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h4 className="text-lg font-bold font-heading text-[#F4F6FF]">
                        {edu.degree}
                      </h4>
                      <div className="text-sm text-[#7CF2D4] font-medium">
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

                  <p className="text-xs sm:text-sm text-[#C9CEE0] font-sans leading-relaxed pt-2 border-t border-white/5">
                    {edu.details}
                  </p>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          {/* Languages Section */}
          <div className="pt-4">
            <TiltCard
              floatingAnimation="slow"
              className="p-6 border border-white/10 bg-[#14182C]/70"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <Languages className="w-5 h-5 text-[#A98BFF]" />
                <h4 className="text-base font-bold font-heading text-[#F4F6FF]">
                  Languages &amp; Communication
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
            </TiltCard>
          </div>
        </div>

        {/* Right Column: Achievements & Certifications (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-2.5 mb-2">
            <Award className="w-5 h-5 text-[#A98BFF]" />
            <h3 className="text-xl font-bold font-heading text-[#F4F6FF]">
              Honors &amp; Certifications
            </h3>
          </div>

          <div className="space-y-4">
            {achievements.map((ach, idx) => (
              <motion.div
                key={ach.title}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
              >
                <TiltCard
                  floatingAnimation="delayed"
                  onClick={() => setSelectedBadge(ach)}
                  className="p-5 border border-white/10 hover:border-[#A98BFF]/50 bg-[#14182C]/85 cursor-pointer group"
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
                      <p className="text-xs text-[#C9CEE0]/80 font-sans line-clamp-2">
                        {ach.description}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          {/* Quick Stat Pill */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-[#7CF2D4]/10 via-[#A98BFF]/10 to-transparent border border-white/10 flex items-center justify-between">
            <div>
              <div className="text-xs font-mono text-[#7CF2D4]">HACKERRANK CERTIFIED</div>
              <div className="text-sm font-bold text-[#F4F6FF]">JavaScript &amp; Algorithms</div>
            </div>
            <span className="text-xs font-mono px-2 py-1 rounded bg-white/10 text-[#A98BFF]">Verified</span>
          </div>
        </div>
      </div>
    </section>
  );
}
