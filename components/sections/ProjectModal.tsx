"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X, ExternalLink, CheckCircle2, Layers, ShieldCheck } from "lucide-react";
import { Project } from "@/data/resume";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!project) return;

    // Pause Lenis smooth scrolling so wheel & touch events scroll modal natively
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    if (lenis) {
      lenis.stop();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      if (lenis) {
        lenis.start();
      }
    };
  }, [project, onClose]);

  if (!mounted || !project) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      data-lenis-prevent="true"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 md:p-10 bg-[#07080F]/90 backdrop-blur-xl animate-in fade-in duration-200"
    >
      {/* Backdrop click to close */}
      <div
        className="fixed inset-0 z-0"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div
        data-lenis-prevent="true"
        className="relative w-full max-w-5xl rounded-3xl bg-[#101528] border border-white/15 p-6 sm:p-8 md:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.8)] z-10 max-h-[88vh] overflow-y-auto overscroll-contain"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close project modal"
          className="absolute top-5 right-5 sm:top-7 sm:right-7 p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#F4F6FF] hover:text-[#7CF2D4] transition-colors focus:outline-none cursor-pointer z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6 pr-10">
          <div className="flex items-center gap-2 text-xs font-mono text-[#7CF2D4] mb-2 uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>{project.category}</span>
          </div>
          <h2
            id="modal-title"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#F4F6FF] font-heading mb-2"
          >
            {project.title}
          </h2>
          <p className="text-sm sm:text-base text-[#D5DAEA]">
            {project.subtitle}
          </p>
        </div>

        {/* Single Image Browser Mockup Frame with clickable Live Preview */}
        <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#07080F] mb-8 shadow-2xl">
          {/* Browser Top Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-black/60 border-b border-white/10 text-xs text-[#D5DAEA]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 font-mono text-[11px] text-[#D5DAEA]/70 hover:text-[#7CF2D4] hover:underline transition-colors hidden sm:inline"
              >
                {project.liveUrl}
              </a>
            </div>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open live preview in new tab"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#7CF2D4]/10 hover:bg-[#7CF2D4]/20 border border-[#7CF2D4]/30 text-[11px] font-mono text-[#7CF2D4] tracking-wider uppercase font-semibold transition-all cursor-pointer"
            >
              <span>Live Preview</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Single Primary Screenshot - Clickable to open live website */}
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={`Visit ${project.title} live`}
            className="group relative aspect-[16/9] w-full bg-[#07080F] flex items-center justify-center block cursor-pointer"
          >
            <Image
              src={project.images[0]}
              alt={`${project.title} screenshot`}
              fill
              className="object-contain transition-transform duration-300 group-hover:scale-[1.01]"
              sizes="(max-width: 1200px) 100vw, 1100px"
              priority
            />
          </a>
        </div>

        {/* Overview & Architecture Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold text-[#F4F6FF] mb-3 flex items-center gap-2 font-heading">
              <Layers className="w-4 h-4 text-[#7CF2D4]" />
              System Architecture & Overview
            </h3>
            <p className="text-sm text-[#D5DAEA] leading-relaxed mb-4">
              {project.fullDescription || project.description}
            </p>
            {project.metrics && project.metrics.length > 0 && (
              <div className="p-4 rounded-xl bg-black/30 border border-white/10 mb-4">
                <div className="text-xs font-mono text-[#7CF2D4] uppercase tracking-wider mb-2">
                  Key Metrics Delivered:
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {project.metrics.map((m, mIdx) => (
                    <div key={mIdx}>
                      <span className="text-[#F4F6FF] font-bold">{m.value}</span>{" "}
                      <span className="text-[#C9CEE0]">{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <h3 className="text-lg font-bold text-[#F4F6FF] mb-3 flex items-center gap-2 font-heading">
              <ShieldCheck className="w-4 h-4 text-[#7CF2D4]" />
              Key Production Highlights
            </h3>
            <ul className="space-y-2.5">
              {project.features.map((feat, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D5DAEA]">
                  <CheckCircle2 className="w-4 h-4 text-[#7CF2D4] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tech Stack Pills */}
        <div className="mb-8 pt-6 border-t border-white/10">
          <h4 className="text-xs font-mono uppercase tracking-wider text-[#D5DAEA] mb-3">
            Technology Stack Deployed:
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-[#F4F6FF]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl border border-white/20 text-sm font-semibold text-[#F4F6FF] hover:bg-white/10 transition-colors cursor-pointer"
          >
            Close Modal
          </button>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#7CF2D4] border-2 border-[#7CF2D4] text-[#07080F] font-bold text-sm shadow-[0_0_20px_rgba(124,242,212,0.3)] hover:-translate-y-0.5 hover:bg-[#8FF6DC] transition-all cursor-pointer"
          >
            <span>Visit Live Platform</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
