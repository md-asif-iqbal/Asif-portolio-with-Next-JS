"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ExternalLink, Sparkles, CheckCircle2, ChevronLeft, ChevronRight, Layers, ShieldCheck } from "lucide-react";
import { Project } from "@/data/resume";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!project) return null;

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto bg-[#07080F]/90 backdrop-blur-xl animate-in fade-in duration-200"
    >
      {/* Backdrop click to close */}
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-5xl rounded-3xl bg-[#0E1226]/95 border border-white/15 p-6 sm:p-8 md:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.8)] z-10 max-h-[92vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close project modal"
          className="absolute top-5 right-5 sm:top-7 sm:right-7 p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#F4F6FF] hover:text-[#7CF2D4] transition-colors focus:outline-none"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6 pr-10">
          <div className="flex items-center gap-2 text-xs font-mono text-[#7CF2D4] mb-2 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{project.category}</span>
          </div>
          <h2
            id="modal-title"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#F4F6FF] font-heading mb-2"
          >
            {project.title}
          </h2>
          <p className="text-sm sm:text-base text-[#C9CEE0]">
            {project.subtitle}
          </p>
        </div>

        {/* Gallery Viewer in Browser Frame */}
        <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#07080F] mb-8 shadow-2xl">
          {/* Browser Top Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#14182C] border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
            </div>
            <div className="text-xs font-mono text-[#C9CEE0]/70 truncate max-w-xs sm:max-w-md bg-black/40 px-4 py-0.5 rounded-full border border-white/5">
              {project.liveUrl}
            </div>
            <span className="text-[11px] font-mono text-[#7CF2D4]">
              {activeImageIndex + 1} / {project.images.length}
            </span>
          </div>

          {/* Main Image Display */}
          <div className="relative aspect-[16/10] w-full bg-[#07080F]">
            <Image
              src={project.images[activeImageIndex]}
              alt={`${project.title} screenshot ${activeImageIndex + 1}`}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1100px"
              className="object-contain"
            />

            {/* Gallery Navigation Arrows */}
            {project.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  aria-label="Previous gallery image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#07080F]/80 hover:bg-[#07080F] text-[#F4F6FF] border border-white/20 transition-all hover:scale-110 shadow-lg"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextImage}
                  aria-label="Next gallery image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#07080F]/80 hover:bg-[#07080F] text-[#F4F6FF] border border-white/20 transition-all hover:scale-110 shadow-lg"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Gallery Thumbnail Strip */}
          <div className="flex items-center gap-3 p-3 bg-[#0E1226] border-t border-white/10 overflow-x-auto">
            {project.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                aria-label={`Show view ${idx + 1}`}
                className={`relative w-24 sm:w-32 aspect-[16/10] rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                  activeImageIndex === idx
                    ? "border-[#7CF2D4] scale-105 shadow-[0_0_12px_rgba(124,242,212,0.4)]"
                    : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="p-4 rounded-xl bg-[#14182C] border border-white/10 text-center"
            >
              <div className="text-xl sm:text-2xl font-black font-heading text-[#7CF2D4] mb-0.5">
                {metric.value}
              </div>
              <div className="text-xs text-[#C9CEE0] font-medium font-sans">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Full Overview */}
        <div className="space-y-4 mb-8 text-[#C9CEE0] text-sm sm:text-base leading-relaxed font-sans">
          <h4 className="text-lg font-bold text-[#F4F6FF] font-heading flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#7CF2D4]" />
            Architecture &amp; System Overview
          </h4>
          <p>{project.fullDescription}</p>
        </div>

        {/* Key Features */}
        <div className="space-y-3 mb-8">
          <h4 className="text-lg font-bold text-[#F4F6FF] font-heading flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#A98BFF]" />
            Core Engineered Features
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.features.map((feat, fIdx) => (
              <div
                key={fIdx}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/5 text-xs sm:text-sm text-[#F4F6FF]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#7CF2D4] flex-shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Tags */}
        <div className="mb-8">
          <div className="text-xs font-mono text-[#C9CEE0]/70 mb-2.5">
            TECHNOLOGIES UTILIZED:
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="text-xs font-mono px-3 py-1.5 rounded-lg bg-[#14182C] border border-white/15 text-[#7CF2D4]"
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
            className="px-6 py-2.5 rounded-xl border border-white/20 text-sm font-semibold text-[#F4F6FF] hover:bg-white/10 transition-colors"
          >
            Close Modal
          </button>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#7CF2D4] to-[#A98BFF] text-[#07080F] font-bold text-sm shadow-[0_0_20px_rgba(124,242,212,0.3)] hover:scale-105 active:scale-95 transition-all"
          >
            <span>Visit Live Platform</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
