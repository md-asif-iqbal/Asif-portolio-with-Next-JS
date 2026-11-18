"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Database,
  ShieldCheck,
  CheckCircle2,
  Wrench,
  Cpu,
  Sparkles,
  Flame,
} from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import TiltCard from "@/components/ui/TiltCard";
import SkillSphere3D from "@/components/ui/SkillSphere3D";

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  Code2,
  Layout,
  Server,
  Database,
  ShieldCheck,
  CheckCircle2,
  Wrench,
  Cpu,
};

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [selectedFilter, setSelectedFilter] = useState<string>("All");

  const categories = RESUME_DATA.skillCategories;
  const filterOptions = ["All", ...categories.map((c) => c.name)];

  const filteredCategories =
    selectedFilter === "All"
      ? categories
      : categories.filter((c) => c.name === selectedFilter);

  return (
    <section
      id="skills"
      ref={containerRef}
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14182C] border border-[#A98BFF]/30 text-xs font-semibold text-[#A98BFF] mb-4"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>TECHNICAL ARSENAL</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading mb-4 text-[#F4F6FF]"
        >
          Full-Stack &amp; AI <span className="text-gradient">Skill Cloud</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-[#C9CEE0] font-sans"
        >
          Battle-tested across 4+ years of building production SaaS, real-time POS systems, and intelligent video proctoring engines.
        </motion.p>
      </div>

      {/* 3D Interactive Tag Sphere (Desktop & Tablet) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mb-16 rounded-3xl border border-white/10 bg-[#0E1226]/60 backdrop-blur-xl p-4 sm:p-6 shadow-2xl relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-2 px-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[#7CF2D4]">
            <span className="w-2 h-2 rounded-full bg-[#7CF2D4] animate-ping" />
            <span>INTERACTIVE 3D SPHERE</span>
          </div>
          <div className="text-[11px] font-mono text-[#C9CEE0]/60">
            DRAG TO ROTATE // HOVER TO INSPECT
          </div>
        </div>

        <SkillSphere3D />
      </motion.div>

      {/* Category Filter Pills */}
      <div className="flex items-center justify-center flex-wrap gap-2 mb-10">
        {filterOptions.map((opt) => (
          <button
            key={opt}
            onClick={() => setSelectedFilter(opt)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              selectedFilter === opt
                ? "bg-gradient-to-r from-[#7CF2D4] to-[#A98BFF] text-[#07080F] font-bold shadow-[0_0_15px_rgba(124,242,212,0.3)]"
                : "bg-[#14182C]/70 text-[#C9CEE0] border border-white/10 hover:border-white/20 hover:text-white"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      {/* Categorized Skill Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {filteredCategories.map((cat, catIdx) => {
          const Icon = CATEGORY_ICONS[cat.iconName] || Code2;

          return (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * catIdx }}
            >
              <TiltCard
                floatingAnimation="slight"
                className="h-full p-5 sm:p-6 border border-white/10 bg-[#14182C]/80 hover:border-[#7CF2D4]/40 flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7CF2D4]/15 to-[#A98BFF]/15 border border-white/10 flex items-center justify-center text-[#7CF2D4]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-bold text-base text-[#F4F6FF] font-heading">
                        {cat.name}
                      </h3>
                    </div>
                    <span className="text-[10px] font-mono text-white/40">
                      0{catIdx + 1}
                    </span>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-2.5">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="group flex items-center justify-between text-xs py-1 px-2 rounded-md hover:bg-white/5 transition-colors"
                      >
                        <div className="flex items-center gap-1.5 text-[#F4F6FF] font-medium">
                          {skill.hot && (
                            <Flame className="w-3.5 h-3.5 text-[#FF8A5B] flex-shrink-0 animate-pulse" />
                          )}
                          <span>{skill.name}</span>
                        </div>
                        {skill.level && (
                          <span
                            className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                              skill.level === "Expert"
                                ? "text-[#7CF2D4] border-[#7CF2D4]/30 bg-[#7CF2D4]/5"
                                : skill.level === "Advanced"
                                ? "text-[#A98BFF] border-[#A98BFF]/30 bg-[#A98BFF]/5"
                                : "text-[#C9CEE0] border-white/10 bg-white/5"
                            }`}
                          >
                            {skill.level}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-[#C9CEE0]/60 font-mono">
                  <span>{cat.skills.length} competencies</span>
                  <span className="text-[#7CF2D4]">verified</span>
                </div>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
