"use client";

import { useEffect, useRef } from "react";
import { Sparkles, Code2, Server, Database, Shield, Cpu, Layout, Layers } from "lucide-react";

const MARQUEE_ITEMS = [
  { name: "Next.js 15 App Router", icon: Layout },
  { name: "React 19 & Fiber", icon: Code2 },
  { name: "TypeScript Strict", icon: Sparkles },
  { name: "Node.js & Nest.js", icon: Server },
  { name: "Google Gemini AI", icon: Cpu },
  { name: "MongoDB & Redis Cache", icon: Database },
  { name: "Granular RBAC Security", icon: Shield },
  { name: "WebRTC Video Proctoring", icon: Layers },
  { name: "Tailwind CSS v4", icon: Layout },
  { name: "CI/CD & Docker", icon: Server },
];

export default function TechMarquee() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let extraSpeed = 0;
    let baseOffset = 0;
    let rafId: number;

    const handleScroll = () => {
      const delta = Math.abs(window.scrollY - lastScrollY);
      extraSpeed = Math.min(delta * 0.08, 6);
      lastScrollY = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    const animate = () => {
      if (scrollerRef.current) {
        baseOffset += 0.6 + extraSpeed;
        extraSpeed *= 0.94; // decay
        scrollerRef.current.style.transform = `translateX(-${baseOffset % 1200}px)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="w-full py-6 overflow-hidden border-y border-white/10 bg-[#0E1226]/40 backdrop-blur-md relative select-none"
    >
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#07080F] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#07080F] to-transparent z-10 pointer-events-none" />

      <div
        ref={scrollerRef}
        className="flex items-center gap-6 whitespace-nowrap will-change-transform"
      >
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-[#F4F6FF]"
            >
              <Icon className="w-3.5 h-3.5 text-[#7CF2D4]" />
              <span>{item.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
