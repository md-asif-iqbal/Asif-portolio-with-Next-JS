"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, MapPin, Sparkles, ChevronRight } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import TiltCard from "@/components/ui/TiltCard";

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const experiences = RESUME_DATA.experience;

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14182C] border border-[#7CF2D4]/30 text-xs font-semibold text-[#7CF2D4] mb-4"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>CAREER TRAJECTORY</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading mb-4 text-[#F4F6FF]"
        >
          Professional <span className="text-gradient">Experience</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-[#C9CEE0] font-sans"
        >
          4+ years delivering enterprise software across 3 innovative technology companies.
        </motion.p>
      </div>

      {/* Vertical Timeline Container */}
      <div className="relative max-w-5xl mx-auto">
        {/* Central Vertical Neon Line */}
        <div
          className="hidden md:block absolute left-1/2 top-8 bottom-8 -translate-x-1/2 w-0.5 bg-gradient-to-b from-[#7CF2D4] via-[#A98BFF] to-transparent shadow-[0_0_12px_rgba(124,242,212,0.4)]"
          aria-hidden="true"
        />

        {/* Mobile Left Timeline Line */}
        <div
          className="md:hidden absolute left-4 top-8 bottom-8 w-0.5 bg-gradient-to-b from-[#7CF2D4] via-[#A98BFF] to-transparent shadow-[0_0_12px_rgba(124,242,212,0.4)]"
          aria-hidden="true"
        />

        {/* Experience Items */}
        <div className="space-y-12 sm:space-y-16">
          {experiences.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            const floatStyle = idx === 0 ? "slow" : idx === 1 ? "delayed" : "slight";

            return (
              <div
                key={exp.company + exp.period}
                className={`relative flex flex-col md:flex-row items-center ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Center Node */}
                <div
                  className="absolute left-4 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center w-8 h-8 rounded-full bg-[#07080F] border-2 border-[#7CF2D4] shadow-[0_0_15px_#7CF2D4]"
                  aria-hidden="true"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7CF2D4] animate-ping" />
                  <span className="absolute w-2 h-2 rounded-full bg-[#A98BFF]" />
                </div>

                {/* Card Container */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: idx * 0.2 }}
                  className={`w-full pl-12 md:pl-0 ${
                    isEven ? "md:pl-12 md:w-1/2" : "md:pr-12 md:w-1/2"
                  }`}
                >
                  <TiltCard
                    floatingAnimation={floatStyle}
                    className="p-6 sm:p-8 border border-white/10 hover:border-[#7CF2D4]/50 bg-[#14182C]/85 shadow-[0_15px_40px_rgba(0,0,0,0.5)]"
                  >
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-4 pb-4 border-b border-white/10">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#F4F6FF]">
                            {exp.company}
                          </h3>
                          {exp.current && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono uppercase bg-[#7CF2D4]/15 border border-[#7CF2D4]/40 text-[#7CF2D4]">
                              Present
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-semibold text-gradient">
                          {exp.role}
                        </div>
                      </div>

                      <div className="flex flex-col items-start md:items-end text-xs text-[#C9CEE0]/80 font-mono space-y-1">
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

                    {/* Bullet Highlights */}
                    <ul className="space-y-2.5 mb-6 text-sm text-[#C9CEE0] font-sans">
                      {exp.highlights.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2.5">
                          <ChevronRight className="w-4 h-4 text-[#7CF2D4] flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[#F4F6FF] hover:border-[#7CF2D4]/30 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </TiltCard>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
