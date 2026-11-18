"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import {
  Sparkles,
  ExternalLink,
  Download,
} from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import TiltCard from "@/components/ui/TiltCard";

function CounterItem({
  value,
  suffix,
  label,
  description,
  delay = 0,
}: {
  value: number;
  suffix: string;
  label: string;
  description: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const end = value;
    const duration = 1800;
    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.floor(easeProgress * end);
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setCount(end);
      }
    };

    const timer = setTimeout(() => {
      requestAnimationFrame(updateCounter);
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [isInView, value, delay]);

  return (
    <TiltCard
      floatingAnimation="slight"
      className="p-5 sm:p-6 flex flex-col justify-between border border-white/10 hover:border-[#7CF2D4]/40 bg-[#14182C]/70"
    >
      <div ref={ref}>
        <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-gradient tracking-tight mb-1">
          {count}
          {suffix}
        </div>
        <div className="text-sm sm:text-base font-bold text-[#F4F6FF] mb-1">
          {label}
        </div>
        <p className="text-xs text-[#C9CEE0]/80 leading-relaxed font-sans">
          {description}
        </p>
      </div>
    </TiltCard>
  );
}

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14182C] border border-[#7CF2D4]/30 text-xs font-semibold text-[#7CF2D4] mb-4"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>ABOUT ME</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading mb-4 text-[#F4F6FF]"
        >
          Engineering Web Systems That <span className="text-gradient">Defy Gravity</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-[#C9CEE0] font-sans"
        >
          From high-throughput SaaS and AI evaluations to enterprise ERPs and global diaspora platforms.
        </motion.p>
      </div>

      {/* Main Grid: Profile Card + Narrative Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center mb-16 sm:mb-20">
        {/* Profile Card with Antigravity Glow */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="lg:col-span-5 flex justify-center"
        >
          <TiltCard
            floatingAnimation="slow"
            className="w-full max-w-md p-4 sm:p-5 border border-white/15 bg-[#14182C]/85 shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
          >
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden mb-4 border border-white/10 group">
              <Image
                src="/profile.webp"
                alt="MD. Asif Iqbal — Software Engineer"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover object-top filter brightness-95 group-hover:scale-105 group-hover:brightness-100 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080F] via-transparent to-transparent opacity-80" />

              {/* Floating Pill on image */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-2 rounded-lg bg-[#07080F]/80 backdrop-blur-md border border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#7CF2D4] animate-pulse" />
                  <span className="text-xs font-semibold text-[#F4F6FF]">Full-Stack &amp; AI</span>
                </div>
                <span className="text-[11px] text-[#A98BFF] font-mono">Dhaka, BD</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#F4F6FF] font-heading">
                    {RESUME_DATA.personal.name}
                  </h3>
                  <p className="text-xs text-[#7CF2D4] font-medium">
                    {RESUME_DATA.personal.role}
                  </p>
                </div>
                <span className="text-xs font-mono px-2 py-1 rounded bg-white/5 border border-white/10 text-[#C9CEE0]">
                  4+ Yrs XP
                </span>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-[#C9CEE0]">
                <span>Status:</span>
                <span className="text-[#7CF2D4] font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7CF2D4]" />
                  Open to High-Impact Roles
                </span>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Narrative & Philosophy */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="space-y-4 text-base sm:text-lg text-[#C9CEE0] leading-relaxed font-sans">
            <p>
              I am a <strong className="text-[#F4F6FF]">Software Engineer with 4+ years</strong> of
              hands-on professional experience engineering production-grade web applications with the{" "}
              <span className="text-[#7CF2D4] font-semibold">MERN stack</span>,{" "}
              <span className="text-[#7CF2D4] font-semibold">Next.js</span>,{" "}
              <span className="text-[#A98BFF] font-semibold">TypeScript</span>, and{" "}
              <span className="text-[#A98BFF] font-semibold">Nest.js</span> across 3 technology companies.
            </p>

            <p>
              My focus centers on delivering resilient, high-speed architectures: writing clean,
              maintainable code, architecting secure REST APIs, and implementing strict RBAC security.
              Whether building AI-driven candidate screening platforms with{" "}
              <span className="text-[#7CF2D4] font-semibold">Google Gemini</span>, enterprise POS/ERP
              engines with multi-branch financial ledgers, or high-scale diaspora platforms like{" "}
              <span className="text-[#A98BFF] font-semibold">Bridge to Bangladesh</span>, I ensure every layer feels weightless, responsive, and rock-solid.
            </p>

            <p>
              I champion database query optimization and caching—slashing MongoDB query times by{" "}
              <strong className="text-[#7CF2D4]">30%</strong> and accelerating page loads by{" "}
              <strong className="text-[#A98BFF]">35%</strong>—while fostering Agile/Scrum engineering
              standards with <strong className="text-[#F4F6FF]">80%+ automated test coverage</strong>.
            </p>
          </div>

          {/* Core competency badges */}
          <div className="pt-2 flex flex-wrap gap-2.5">
            {[
              "Production MERN",
              "Next.js App Router",
              "TypeScript Strict",
              "Nest.js Architecture",
              "Google Gemini AI",
              "MongoDB Optimization",
              "Granular RBAC",
              "CI/CD Pipelines",
              "Agile / Scrum",
            ].map((badge) => (
              <span
                key={badge}
                className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#14182C] border border-white/10 text-[#F4F6FF] hover:border-[#7CF2D4]/40 transition-colors"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#07080F] bg-[#7CF2D4] hover:bg-[#7CF2D4]/90 shadow-[0_0_20px_rgba(124,242,212,0.3)] transition-all"
            >
              <span>Explore Projects</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href={RESUME_DATA.personal.social.resumePdf}
              download="Md_Asif_Iqbal_CV.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-[#C9CEE0] hover:text-[#F4F6FF] border border-white/15 hover:border-white/30 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Full Resume</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Animated Count-up Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
        {RESUME_DATA.stats.map((stat, idx) => (
          <CounterItem
            key={stat.label}
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
            description={stat.description}
            delay={idx * 0.1}
          />
        ))}
      </div>
    </section>
  );
}
