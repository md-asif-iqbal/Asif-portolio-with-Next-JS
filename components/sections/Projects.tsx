"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import {
  Sparkles,
  CheckCircle2,
  Maximize2,
  ArrowUpRight,
} from "lucide-react";
import { RESUME_DATA, Project } from "@/data/resume";
import TiltCard from "@/components/ui/TiltCard";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects = RESUME_DATA.projects;

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14182C] border border-[#7CF2D4]/30 text-xs font-semibold text-[#7CF2D4] mb-4"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>FEATURED PRODUCTIONS</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight font-heading mb-4 text-[#F4F6FF]"
        >
          Signature <span className="text-gradient">Creations</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-[#C9CEE0] font-sans"
        >
          Large-scale web platforms engineered for speed, AI intelligence, and seamless real-time interaction.
        </motion.p>
      </div>

      {/* 3 Large Showcase Project Cards */}
      <div className="space-y-20 sm:space-y-28">
        {projects.map((project, idx) => {
          const isReverse = idx % 2 === 1;
          const floatStyle = idx === 0 ? "slow" : idx === 1 ? "delayed" : "slight";

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
            >
              <TiltCard
                floatingAnimation={floatStyle}
                maxTilt={6}
                scale={1.01}
                className="p-6 sm:p-8 md:p-10 border border-white/10 hover:border-[#7CF2D4]/40 bg-[#14182C]/80 shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center ${
                    isReverse ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Left Column (or Right on reverse): Floating Browser Mockup Frame */}
                  <div
                    className={`lg:col-span-7 ${
                      isReverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div
                      onClick={() => setSelectedProject(project)}
                      className="group cursor-pointer relative rounded-2xl overflow-hidden border border-white/15 bg-[#07080F] shadow-2xl transition-all duration-500 hover:border-[#7CF2D4]/60 hover:shadow-[0_0_35px_rgba(124,242,212,0.25)]"
                    >
                      {/* Browser Frame Top Bar */}
                      <div className="flex items-center justify-between px-4 py-3 bg-[#0E1226] border-b border-white/10">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                        </div>
                        <div className="text-[11px] font-mono text-[#C9CEE0]/60 truncate max-w-xs bg-black/40 px-3 py-0.5 rounded-full border border-white/5">
                          {project.liveUrl.replace("https://", "")}
                        </div>
                        <div className="flex items-center gap-1 text-[11px] font-mono text-[#7CF2D4]">
                          <Maximize2 className="w-3 h-3 group-hover:scale-125 transition-transform" />
                          <span className="hidden sm:inline">Inspect</span>
                        </div>
                      </div>

                      {/* Main Image with Parallax Zoom */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#07080F]">
                        <Image
                          src={project.images[0]}
                          alt={project.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 650px"
                          className="object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#07080F]/80 via-transparent to-transparent opacity-40 group-hover:opacity-10 transition-opacity" />

                        {/* Hover Overlay Hint */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px]">
                          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#07080F]/90 text-xs font-bold text-[#7CF2D4] border border-[#7CF2D4]/40 shadow-xl">
                            <Maximize2 className="w-3.5 h-3.5" />
                            Click to Open Gallery &amp; Architecture Details
                          </span>
                        </div>
                      </div>

                      {/* Frame Bottom Metric Strip */}
                      <div className="grid grid-cols-3 divide-x divide-white/10 bg-[#0E1226]/90 border-t border-white/10 text-center py-2.5 px-2">
                        {project.metrics.map((m) => (
                          <div key={m.label} className="px-2">
                            <div className="text-xs sm:text-sm font-bold font-heading text-[#7CF2D4]">
                              {m.value}
                            </div>
                            <div className="text-[10px] text-[#C9CEE0]/70 truncate">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column (or Left on reverse): Description & Details */}
                  <div
                    className={`lg:col-span-5 space-y-5 ${
                      isReverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono text-[#7CF2D4] mb-2 uppercase tracking-wider">
                        <span className="w-2 h-2 rounded-full bg-[#7CF2D4]" />
                        <span>{project.category}</span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F4F6FF] font-heading mb-2">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#A98BFF] font-medium font-mono">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-[#C9CEE0] leading-relaxed font-sans">
                      {project.description}
                    </p>

                    {/* Key Feature Bullets */}
                    <div className="space-y-2 pt-2">
                      {project.features.slice(0, 4).map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F4F6FF]">
                          <CheckCircle2 className="w-4 h-4 text-[#7CF2D4] flex-shrink-0 mt-0.5" />
                          <span className="leading-snug">{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Chips */}
                    <div className="pt-2 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[#C9CEE0] hover:text-[#7CF2D4] hover:border-[#7CF2D4]/30 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-4 flex flex-wrap items-center gap-4">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#07080F] bg-gradient-to-r from-[#7CF2D4] to-[#A98BFF] shadow-[0_0_20px_rgba(124,242,212,0.3)] hover:shadow-[0_0_25px_rgba(169,139,255,0.45)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
                      >
                        <Maximize2 className="w-4 h-4" />
                        <span>View Project Details</span>
                      </button>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-[#F4F6FF] bg-[#0E1226] border border-white/15 hover:border-[#7CF2D4]/50 hover:text-[#7CF2D4] transition-all"
                      >
                        <span>Live Preview</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
