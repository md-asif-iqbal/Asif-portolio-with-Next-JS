"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, MapPin, Download, Eye } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const fullName = RESUME_DATA.personal.name;

  // Typewriter effect for name
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayText(fullName.slice(0, index + 1));
      index++;
      if (index >= fullName.length) {
        clearInterval(interval);
      }
    }, 70);

    return () => clearInterval(interval);
  }, [fullName]);

  const handleScrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      const lenis = (window as unknown as { __lenis?: { scrollTo: (target: Element) => void } }).__lenis;
      if (lenis) {
        lenis.scrollTo(target);
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden text-center"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center z-10">
        {/* Status Pill / Location */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#14182C]/80 border border-white/10 backdrop-blur-md mb-6 shadow-[0_0_20px_rgba(124,242,212,0.15)] animate-float-slight"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7CF2D4] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7CF2D4]" />
          </span>
          <span className="text-xs font-medium text-[#C9CEE0] flex items-center gap-1.5">
            <MapPin className="w-3 h-3 text-[#7CF2D4]" />
            {RESUME_DATA.personal.location}
          </span>
          <span className="text-white/20">|</span>
          <span className="text-xs text-[#7CF2D4] font-medium">Available for Hire</span>
        </motion.div>

        {/* Name with Animated Typewriter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-4"
        >
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-[#F4F6FF] font-heading drop-shadow-lg">
            {displayText}
            <span className="inline-block w-1.5 h-9 sm:h-14 md:h-16 ml-1.5 bg-[#7CF2D4] animate-pulse align-middle" />
          </h1>
        </motion.div>

        {/* Role & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-6"
        >
          <div className="inline-block text-xl sm:text-2xl md:text-3xl font-bold tracking-wide font-heading">
            <span className="text-gradient">SOFTWARE ENGINEER</span>
            <span className="text-white/40 mx-2 sm:mx-3">—</span>
            <span className="text-[#C9CEE0] font-normal text-lg sm:text-2xl">MERN, Next.js &amp; AI</span>
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-2xl text-base sm:text-lg md:text-xl text-[#C9CEE0] leading-relaxed mb-10 font-sans"
        >
          &ldquo;{RESUME_DATA.personal.tagline}&rdquo;
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 mb-14"
        >
          {/* Primary CTA: See my work */}
          <button
            onClick={() => handleScrollTo("projects")}
            className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm text-[#07080F] bg-gradient-to-r from-[#7CF2D4] to-[#A98BFF] shadow-[0_0_25px_rgba(124,242,212,0.35)] hover:shadow-[0_0_35px_rgba(169,139,255,0.5)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <Eye className="w-4 h-4 text-[#07080F]" />
            <span>See my work</span>
          </button>

          {/* Secondary CTA: Get in touch */}
          <button
            onClick={() => handleScrollTo("contact")}
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm text-[#F4F6FF] bg-[#14182C]/80 border border-white/15 hover:border-[#7CF2D4]/50 hover:bg-[#14182C] shadow-lg hover:shadow-[0_0_20px_rgba(124,242,212,0.15)] hover:scale-105 active:scale-95 transition-all duration-300 backdrop-blur-md cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#7CF2D4] group-hover:rotate-12 transition-transform" />
            <span>Get in touch</span>
          </button>

          {/* Download CV */}
          <a
            href={RESUME_DATA.personal.social.resumePdf}
            download="Md_Asif_Iqbal_CV.pdf"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium text-[#C9CEE0] hover:text-[#7CF2D4] border border-white/10 hover:border-[#7CF2D4]/30 hover:bg-white/5 transition-all duration-200"
          >
            <Download className="w-4 h-4" />
            <span>Download CV</span>
          </a>
        </motion.div>

        {/* Floating Quick Chips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-wrap justify-center gap-2.5 max-w-xl"
        >
          <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#C9CEE0] backdrop-blur-sm">
            🚀 4+ Years Experience
          </span>
          <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#C9CEE0] backdrop-blur-sm">
            ⚡ Next.js 15 &amp; React 19
          </span>
          <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#C9CEE0] backdrop-blur-sm">
            🤖 Google Gemini AI SaaS
          </span>
          <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#C9CEE0] backdrop-blur-sm">
            🛡️ RBAC &amp; POS/ERP
          </span>
        </motion.div>
      </div>

      {/* Floating Weightless Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-auto cursor-pointer"
        onClick={() => handleScrollTo("about")}
      >
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9CEE0]/60 font-semibold">
          SCROLL TO EXPLORE
        </span>
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2 p-1">
          <motion.div
            animate={{
              y: [0, 12, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1.5 h-1.5 rounded-full bg-[#7CF2D4]"
          />
        </div>
      </motion.div>
    </section>
  );
}
