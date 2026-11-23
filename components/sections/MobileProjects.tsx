"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { CheckCircle2, Maximize2, ArrowUpRight, FolderGit2 } from "lucide-react";
import { RESUME_DATA, Project } from "@/data/resume";
import ProjectModal from "./ProjectModal";

export default function MobileProjects() {
  const projects = RESUME_DATA.projects;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

  // IntersectionObserver to update sticky progress indicator without re-render storms
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            if (!isNaN(index)) {
              setActiveProjectIndex(index);
            }
          }
        });
      },
      { threshold: 0.4 }
    );

    blockRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full bg-[#07080F] py-16 px-4 sm:px-6 relative">
      {/* Sticky Top/Corner Progress Pill */}
      <div className="sticky top-20 z-30 flex justify-between items-center mb-6 py-2 px-4 rounded-full bg-[#0E1226]/90 border border-white/10 backdrop-blur-md shadow-lg max-w-sm mx-auto">
        <div className="flex items-center gap-2">
          <FolderGit2 className="w-3.5 h-3.5 text-[#7CF2D4]" />
          <span className="text-xs font-mono font-bold text-[#F4F6FF]">
            PROJECTS // SHOWCASE
          </span>
        </div>
        <div className="text-xs font-mono font-bold text-[#7CF2D4]">
          0{activeProjectIndex + 1} / 03
        </div>
      </div>

      {/* Project Detail Gallery Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Vertical Stack of 3 Project Blocks (No scroll snap, natural smooth flow) */}
      <div className="flex flex-col gap-14 max-w-lg mx-auto">
        {projects.map((p, idx) => (
          <div
            key={p.id}
            data-index={idx}
            ref={(el) => {
              blockRefs.current[idx] = el;
            }}
            className="flex flex-col gap-5"
          >
            {/* 1. IMAGE FIRST: 3D Floating Bezel Frame */}
            <div
              onClick={() => setSelectedProject(p)}
              className="w-full aspect-[16/10] rounded-2xl bg-[#0E1226] border border-white/15 p-2 shadow-xl cursor-pointer transition-transform active:scale-[0.98]"
              style={{
                perspective: "1000px",
                transform: "rotateX(3deg)",
              }}
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#07080F] border border-white/10">
                {/* Browser Bezel Header */}
                <div className="flex items-center justify-between px-3 py-1.5 bg-[#0A0F1C] border-b border-white/10 text-[10px] text-[#C9CEE0]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
                    <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                    <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
                    <span className="ml-2 font-mono text-[9px] text-[#C9CEE0]/70 truncate max-w-[140px]">
                      {p.liveUrl}
                    </span>
                  </div>
                  <span className="text-[#7CF2D4] font-mono text-[10px] font-bold">
                    0{idx + 1} / 03
                  </span>
                </div>

                {/* Screenshot Image with Fallback */}
                <div className="relative w-full h-[calc(100%-25px)]">
                  <Image
                    src={p.images[0]}
                    alt={p.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 540px"
                    className="object-contain"
                    priority={idx === 0}
                    loading={idx === 0 ? "eager" : "lazy"}
                  />
                </div>
              </div>
            </div>

            {/* 2. DETAILS SECOND: Solid #0E1226 Reading Panel */}
            <div className="w-full rounded-3xl bg-[#0E1226] border border-white/14 p-5 sm:p-6 shadow-xl flex flex-col gap-4">
              {/* Category & Index */}
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <span className="text-xs font-mono font-bold text-[#7CF2D4]">
                  0{idx + 1} / 03
                </span>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#07080F] border border-white/10 text-[#C9CEE0]">
                  {p.category}
                </span>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#F4F6FF] leading-snug">
                  {p.title}
                </h3>
                <p className="text-xs font-mono text-[#7CF2D4] mt-0.5">
                  {p.subtitle}
                </p>
              </div>

              {/* Description (2 to 3 lines) */}
              <p className="text-sm text-[#C9CEE0] leading-relaxed line-clamp-3">
                {p.description}
              </p>

              {/* 3 Key Feature Bullets */}
              <div className="space-y-2 pt-1">
                {p.features.slice(0, 3).map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2.5 text-xs text-[#F4F6FF]">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#7CF2D4]" />
                    <span className="leading-snug">{feat}</span>
                  </div>
                ))}
              </div>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {p.tags.slice(0, 5).map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono px-2.5 py-1.5 rounded-lg bg-[#07080F] border border-white/10 text-[#F4F6FF] min-h-[32px] flex items-center"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Stacked Full-Width Buttons (min 48px height) */}
              <div className="pt-2 flex flex-col gap-2.5 w-full">
                <button
                  onClick={() => setSelectedProject(p)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 min-h-[48px] rounded-xl text-xs font-bold text-[#07080F] bg-[#7CF2D4] border-2 border-[#7CF2D4] shadow-md cursor-pointer active:scale-98 transition-transform"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span>View Project</span>
                </button>

                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 min-h-[48px] rounded-xl text-xs font-semibold text-[#F4F6FF] bg-transparent border-2 border-white/20 active:scale-98 transition-transform"
                >
                  <span>Case study</span>
                  <ArrowUpRight className="w-4 h-4 text-[#7CF2D4]" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
