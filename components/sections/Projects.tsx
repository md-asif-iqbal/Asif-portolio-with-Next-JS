"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Maximize2,
  ArrowUpRight,
  FolderGit2,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RESUME_DATA, Project } from "@/data/resume";
import ProjectModal from "./ProjectModal";
import MobileProjects from "./MobileProjects";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Dedicated color theme per project derived from project's identity & screenshot
const PROJECT_THEMES = [
  {
    // Bridge to Bangladesh (bridgetobd.org) - Emerald / Mint
    id: "bridge-to-bd",
    bg: "#061A14",
    surface: "#0D261F",
    accent: "#7CF2D4",
    border: "rgba(124, 242, 212, 0.35)",
    glow: "rgba(124, 242, 212, 0.18)",
    boxShadow: "0 0 45px rgba(124, 242, 212, 0.22)",
  },
  {
    // AI-Based Interview System - Violet / Purple
    id: "ai-interview",
    bg: "#120924",
    surface: "#1D1038",
    accent: "#A98BFF",
    border: "rgba(169, 139, 255, 0.35)",
    glow: "rgba(169, 139, 255, 0.18)",
    boxShadow: "0 0 45px rgba(169, 139, 255, 0.22)",
  },
  {
    // BD Shoes Storefront - Warm Amber / Obsidian
    id: "bd-shoes",
    bg: "#1C0D08",
    surface: "#2A150D",
    accent: "#FF8A5B",
    border: "rgba(255, 138, 91, 0.35)",
    glow: "rgba(255, 138, 91, 0.18)",
    boxShadow: "0 0 45px rgba(255, 138, 91, 0.22)",
  },
];

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects = RESUME_DATA.projects;
  const activeProj = projects[activeIndex];
  const activeTheme = PROJECT_THEMES[activeIndex] || PROJECT_THEMES[0];

  // GSAP ScrollTrigger Pin for desktop only (>= 1024px)
  useEffect(() => {
    if (window.innerWidth < 1024) return;

    const container = containerRef.current;
    const pinWrap = pinWrapRef.current;
    if (!container || !pinWrap) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const st = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "+=200%",
      pin: pinWrap,
      scrub: 0.6,
      anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress;
        let idx = 0;
        if (p > 0.66) idx = 2;
        else if (p > 0.33) idx = 1;
        setActiveIndex(idx);
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  // Arrow key navigation (desktop)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) => Math.min(projects.length - 1, prev + 1));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [projects.length]);

  return (
    <>
      {/* =========================================================================
          DESKTOP PROJECTS (>= 1024px) - PINNED 3D SHOWCASE UNTOUCHED
          ========================================================================= */}
      <section
        id="projects"
        ref={containerRef}
        className="hidden lg:block relative w-full h-[300vh] transition-colors duration-700 ease-out"
        style={{
          backgroundColor: activeTheme.bg,
        }}
      >
        {/* Detail Gallery Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        {/* Pinned 100vh Viewport */}
        <div
          ref={pinWrapRef}
          className="h-screen w-full flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden z-20"
        >
          {/* Section Mini Tag */}
          <div className="mb-4">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-mono font-semibold transition-colors duration-500"
              style={{
                backgroundColor: activeTheme.surface,
                borderColor: activeTheme.border,
                color: activeTheme.accent,
              }}
            >
              <FolderGit2 className="w-3.5 h-3.5" style={{ color: activeTheme.accent }} />
              <span>PINNED SHOWCASE // 0{activeIndex + 1} OF 03</span>
            </div>
          </div>

          {/* 2-Column Grid: Left Reading Zone, Right Single 3D Device View */}
          <div className="grid grid-cols-12 gap-12 items-center">
            {/* READING ZONE (5 cols) */}
            <div className="col-span-5 z-20">
              <div
                className="reading-panel relative transition-colors duration-500"
                style={{
                  borderColor: activeTheme.border,
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProj.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-4"
                  >
                    {/* Rotating Big Index Number */}
                    <div className="flex items-center justify-between pb-2 border-b border-white/10">
                      <div className="text-4xl font-extrabold font-heading text-[#F4F6FF]">
                        0{activeIndex + 1}
                        <span className="text-sm font-mono text-[#C9CEE0] ml-2">/ 03</span>
                      </div>
                      <span
                        className="text-xs font-mono px-2.5 py-1 rounded border transition-colors duration-500"
                        style={{
                          backgroundColor: activeTheme.surface,
                          borderColor: activeTheme.border,
                          color: activeTheme.accent,
                        }}
                      >
                        {activeProj.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-3xl font-extrabold font-heading text-[#F4F6FF] leading-snug">
                      {activeProj.title}
                    </h3>

                    {/* Subtitle */}
                    <p className="text-xs font-mono text-[#AAB3CF]">
                      {activeProj.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-[15px] text-[#C9CEE0] leading-[1.7] font-sans">
                      {activeProj.description}
                    </p>

                    {/* 3 Feature Bullets */}
                    <div className="space-y-2 pt-1">
                      {activeProj.features.slice(0, 3).map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5 text-sm text-[#F4F6FF]">
                          <CheckCircle2
                            className="w-4 h-4 flex-shrink-0 mt-0.5 transition-colors duration-500"
                            style={{ color: activeTheme.accent }}
                          />
                          <span className="leading-snug">{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {activeProj.tags.slice(0, 5).map((t) => (
                        <span
                          key={t}
                          className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[#07080F]/60 border border-white/10 text-[#F4F6FF]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Solid Action Buttons with active accent */}
                    <div className="pt-3 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => setSelectedProject(activeProj)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl text-xs font-bold text-[#07080F] transition-all hover:-translate-y-0.5 cursor-pointer shadow-md"
                        style={{
                          backgroundColor: activeTheme.accent,
                          border: `2px solid ${activeTheme.accent}`,
                        }}
                      >
                        <Maximize2 className="w-4 h-4" />
                        <span>View Project</span>
                      </button>

                      <a
                        href={activeProj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold text-[#F4F6FF] bg-transparent border-2 border-[#F4F6FF] hover:bg-[#F4F6FF] hover:text-[#07080F] transition-all hover:-translate-y-0.5"
                      >
                        <span>Case study</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* 3D ZONE: Exactly 1 Active Project Device Mockup */}
            <div className="col-span-7 h-[560px] relative flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProj.id}
                  initial={{ opacity: 0, scale: 0.92, y: 18 }}
                  animate={{ opacity: 1, scale: 1.0, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -18 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setSelectedProject(activeProj)}
                  className="w-full max-w-[620px] aspect-[16/10] rounded-2xl p-3.5 cursor-pointer will-change-transform transition-all"
                  style={{
                    backgroundColor: activeTheme.surface,
                    border: `2px solid ${activeTheme.accent}`,
                    boxShadow: activeTheme.boxShadow,
                  }}
                >
                  {/* Laptop Screen Bezel */}
                  <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#07080F] border border-white/10">
                    {/* Browser Header Bar */}
                    <div className="flex items-center justify-between px-3.5 py-2 bg-[#0A0F1C] border-b border-white/10 text-[10px] text-[#C9CEE0]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                        <span className="ml-2 font-mono text-[10px] text-[#C9CEE0]/80">
                          {activeProj.liveUrl}
                        </span>
                      </div>
                      <div className="font-mono font-bold" style={{ color: activeTheme.accent }}>
                        0{activeIndex + 1} / 03
                      </div>
                    </div>

                    {/* Single Crisp Screenshot View */}
                    <div className="relative w-full h-[calc(100%-30px)]">
                      <Image
                        src={activeProj.images[0]}
                        alt={activeProj.title}
                        fill
                        sizes="640px"
                        className="object-contain"
                        priority
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Vertical Progress Rail with 3 Clickable Dots */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 z-30">
            {projects.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => setActiveIndex(dotIdx)}
                aria-label={`Go to project 0${dotIdx + 1}`}
                className="p-1 cursor-pointer focus:outline-none"
              >
                <div
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: activeIndex === dotIdx ? "12px" : "10px",
                    height: activeIndex === dotIdx ? "32px" : "10px",
                    backgroundColor: activeIndex === dotIdx ? activeTheme.accent : "rgba(255, 255, 255, 0.25)",
                    boxShadow: activeIndex === dotIdx ? `0 0 12px ${activeTheme.accent}` : "none",
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          MOBILE & TABLET PROJECTS (< 1024px) - IMAGE FIRST VERTICAL STACK
          ========================================================================= */}
      <div className="lg:hidden">
        <MobileProjects />
      </div>
    </>
  );
}
