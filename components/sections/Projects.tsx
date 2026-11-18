"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Sparkles,
  CheckCircle2,
  Maximize2,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { RESUME_DATA, Project } from "@/data/resume";
import ProjectModal from "./ProjectModal";
import MagneticButton from "@/components/ui/MagneticButton";
import { ScrollReveal, HeadingReveal } from "@/components/ui/ScrollReveal";

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const touchStartX = useRef(0);

  const projects = RESUME_DATA.projects;
  const activeProj = projects[activeIndex];

  useEffect(() => {
    const checkMob = () => setIsMobile(window.innerWidth < 1024);
    checkMob();
    window.addEventListener("resize", checkMob);
    return () => window.removeEventListener("resize", checkMob);
  }, []);

  // Arrow keys navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev > 0 ? prev - 1 : projects.length - 1));
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev < projects.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [projects.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX > 45) {
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : projects.length - 1));
    } else if (deltaX < -45) {
      setActiveIndex((prev) => (prev < projects.length - 1 ? prev + 1 : 0));
    }
  };

  return (
    <section
      id="projects"
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 overflow-hidden"
    >
      {/* Detail Gallery Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Section Header */}
      <div className="mb-14 text-left">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14182C] border border-[#7CF2D4]/30 text-xs font-semibold text-[#7CF2D4] mb-3 font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SIGNATURE CREATIONS</span>
          </div>
        </ScrollReveal>

        <HeadingReveal as="h2" className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F4F6FF]">
          Production Software Showcase
        </HeadingReveal>

        <ScrollReveal delay={0.15}>
          <p className="max-reading-width text-base sm:text-lg text-[#C9CEE0] mt-3 font-sans leading-[1.75]">
            Large-scale web platforms engineered for speed, AI intelligence, and seamless real-time interaction.
          </p>
        </ScrollReveal>
      </div>

      {/* 3D COVERFLOW CAROUSEL (Desktop) / SWIPE LIST (Mobile) */}
      {!isMobile ? (
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full h-[480px] sm:h-[540px] flex items-center justify-center perspective-container select-none mb-12"
        >
          {projects.map((proj, idx) => {
            const offset = idx - activeIndex;
            const isActive = offset === 0;
            const isLeft = offset === -1 || (activeIndex === 0 && idx === projects.length - 1);
            const isRight = offset === 1 || (activeIndex === projects.length - 1 && idx === 0);

            let transform = "translateX(0) scale(0.6) opacity(0) pointer-events-none";
            let zIndex = 10;
            let opacity = 0;

            if (isActive) {
              transform = "translateX(0) scale(1) rotateY(0deg)";
              zIndex = 30;
              opacity = 1;
            } else if (isLeft) {
              transform = "translateX(-62%) scale(0.84) rotateY(34deg)";
              zIndex = 20;
              opacity = 0.65;
            } else if (isRight) {
              transform = "translateX(62%) scale(0.84) rotateY(-34deg)";
              zIndex = 20;
              opacity = 0.65;
            }

            return (
              <div
                key={proj.id}
                onClick={() => {
                  if (isActive) setSelectedProject(proj);
                  else setActiveIndex(idx);
                }}
                style={{
                  transform,
                  zIndex,
                  opacity,
                  transition: "transform 0.65s cubic-bezier(0.2, 0.9, 0.3, 1), opacity 0.5s ease",
                  transformStyle: "preserve-3d",
                }}
                className="absolute w-[90%] max-w-[720px] rounded-3xl overflow-hidden border border-white/20 bg-[#0E1226]/95 backdrop-blur-xl shadow-2xl cursor-pointer group"
              >
                {/* Laptop / Browser Frame Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#14182C] border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <div className="text-xs font-mono text-[#C9CEE0]/70 truncate max-w-xs bg-black/40 px-3 py-0.5 rounded-full border border-white/5">
                    {proj.liveUrl.replace("https://", "")}
                  </div>
                  <div className="flex items-center gap-1 text-xs font-mono text-[#7CF2D4]">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Inspect</span>
                  </div>
                </div>

                {/* Screenshot Frame */}
                <div className="relative aspect-[16/10] w-full bg-[#07080F]">
                  <Image
                    src={proj.images[0]}
                    alt={proj.title}
                    fill
                    sizes="720px"
                    className="object-contain"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors" />

                  {/* Frame Footer Metrics */}
                  <div className="absolute bottom-0 inset-x-0 grid grid-cols-3 divide-x divide-white/10 bg-[#07080F]/90 backdrop-blur-md border-t border-white/10 py-2.5 text-center">
                    {proj.metrics.map((m) => (
                      <div key={m.label} className="px-2">
                        <div className="text-xs sm:text-sm font-bold font-heading text-[#7CF2D4]">
                          {m.value}
                        </div>
                        <div className="text-[10px] text-[#C9CEE0]/70 truncate font-mono">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Mobile Swipe List */
        <div className="space-y-8 mb-10">
          {projects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setSelectedProject(proj)}
              className="rounded-2xl overflow-hidden border border-white/15 bg-[#0E1226]/90 shadow-xl"
            >
              <div className="p-3 bg-[#14182C] flex items-center justify-between text-xs font-mono text-[#7CF2D4]">
                <span>{proj.title}</span>
                <Maximize2 className="w-4 h-4" />
              </div>
              <div className="relative aspect-[16/10] w-full bg-[#07080F]">
                <Image
                  src={proj.images[0]}
                  alt={proj.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Carousel Navigation Controls (Desktop) */}
      {!isMobile && (
        <div className="flex items-center justify-center gap-4 mb-8">
          <button
            onClick={() => setActiveIndex((prev) => (prev > 0 ? prev - 1 : projects.length - 1))}
            aria-label="Previous project"
            className="p-3 rounded-xl bg-[#14182C] border border-white/15 text-[#F4F6FF] hover:border-[#7CF2D4] hover:text-[#7CF2D4] transition-all cursor-pointer focus:outline-none"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            {projects.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all duration-300 rounded-full ${
                  activeIndex === idx
                    ? "w-8 h-2.5 bg-[#7CF2D4] shadow-[0_0_10px_#7CF2D4]"
                    : "w-2.5 h-2.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setActiveIndex((prev) => (prev < projects.length - 1 ? prev + 1 : 0))}
            aria-label="Next project"
            className="p-3 rounded-xl bg-[#14182C] border border-white/15 text-[#F4F6FF] hover:border-[#7CF2D4] hover:text-[#7CF2D4] transition-all cursor-pointer focus:outline-none"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* ACTIVE PROJECT READING PANEL */}
      <ScrollReveal className="reading-panel max-w-4xl mx-auto space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-xs font-mono uppercase text-[#7CF2D4] mb-1">
              {activeProj.category}
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#F4F6FF]">
              {activeProj.title}
            </h3>
            <p className="text-sm font-mono text-[#A98BFF] mt-0.5">
              {activeProj.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <MagneticButton
              variant="primary"
              onClick={() => setSelectedProject(activeProj)}
              ariaLabel="View Details"
            >
              <Maximize2 className="w-4 h-4 text-[#07080F]" />
              <span>View Details &amp; Gallery</span>
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              href={activeProj.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              ariaLabel="Live Preview"
            >
              <span>Live Preview</span>
              <ArrowUpRight className="w-4 h-4 text-[#7CF2D4]" />
            </MagneticButton>
          </div>
        </div>

        <p className="max-reading-width text-base sm:text-lg text-[#C9CEE0] leading-[1.75] font-sans">
          {activeProj.description}
        </p>

        {/* 4 Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {activeProj.features.slice(0, 4).map((feat, fIdx) => (
            <div
              key={fIdx}
              className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/5 text-xs sm:text-sm text-[#F4F6FF]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#7CF2D4] flex-shrink-0 mt-0.5" />
              <span>{feat}</span>
            </div>
          ))}
        </div>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
          {activeProj.tags.map((t) => (
            <span
              key={t}
              className="text-xs font-mono px-3 py-1.5 rounded-lg bg-[#14182C] border border-white/10 text-[#F4F6FF]"
            >
              {t}
            </span>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
