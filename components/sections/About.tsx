"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Sparkles, ArrowUpRight, Download } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import MagneticButton from "@/components/ui/MagneticButton";
import { ScrollReveal, HeadingReveal } from "@/components/ui/ScrollReveal";

function StatSlab({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const [count, setCount] = useState(0);
  const slabRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = slabRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true);
          const duration = 1600;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(2, -10 * progress);
            setCount(Math.floor(ease * value));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(value);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, started]);

  return (
    <div
      ref={slabRef}
      className="p-4 sm:p-5 rounded-2xl bg-[#07080F]/80 border border-white/10 shadow-lg flex flex-col justify-between"
      style={{
        transform: "translateZ(30px)",
      }}
    >
      <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-[#F4F6FF] mb-1">
        {count}
        <span className="text-[#7CF2D4]">{suffix}</span>
      </div>
      <div className="text-xs sm:text-sm font-medium text-[#C9CEE0] font-sans">
        {label}
      </div>
    </div>
  );
}

export default function About() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glareX: 50, glareY: 50 });
  const [elevation, setElevation] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;

    const rx = ((y - cy) / cy) * -9;
    const ry = ((x - cx) / cx) * 9;
    setTilt({
      rx,
      ry,
      glareX: (x / rect.width) * 100,
      glareY: (y / rect.height) * 100,
    });
    setElevation(true);
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 50 });
    setElevation(false);
  };

  return (
    <section
      id="about"
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10"
    >
      {/* Section Header */}
      <div className="mb-14 text-left">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14182C] border border-[#7CF2D4]/30 text-xs font-semibold text-[#7CF2D4] mb-3 font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ABOUT THE ENGINEER</span>
          </div>
        </ScrollReveal>

        <HeadingReveal as="h2" className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F4F6FF]">
          Engineering Weightless, Scalable Systems
        </HeadingReveal>
      </div>

      {/* 2-COLUMN LAYOUT: LEFT = 3D PROFILE CARD, RIGHT = READING PANEL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* LEFT COLUMN: 3D PROFILE CARD (5 cols) */}
        <div className="lg:col-span-5 flex justify-center relative perspective-container">
          {/* 2 Small Orbiting Rings situated BEHIND photo card only */}
          <div
            className="absolute -inset-8 rounded-full border border-dashed border-[#7CF2D4]/20 pointer-events-none animate-orbit"
            aria-hidden="true"
          />
          <div
            className="absolute -inset-16 rounded-full border border-[#A98BFF]/15 pointer-events-none [animation:orbitClockwise_28s_linear_infinite_reverse]"
            aria-hidden="true"
          />

          {/* 3D Floating Profile Card with Layered Depth */}
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1200px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
              transformStyle: "preserve-3d",
              transition: elevation ? "transform 0.1s ease-out, box-shadow 0.25s ease" : "transform 0.5s ease-out, box-shadow 0.4s ease",
              boxShadow: elevation
                ? "0 25px 50px -15px rgba(0, 0, 0, 0.8), 0 0 25px rgba(124, 242, 212, 0.15)"
                : "0 15px 35px -10px rgba(0, 0, 0, 0.6)",
            }}
            className="relative w-full max-w-[380px] p-4 sm:p-5 rounded-3xl bg-[#0E1226]/90 backdrop-blur-xl rotating-gradient-border shadow-2xl animate-float-slow select-none"
          >
            {/* Glare highlight */}
            <div
              className="absolute inset-0 pointer-events-none rounded-3xl z-30 transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(124, 242, 212, 0.18), transparent 65%)`,
              }}
              aria-hidden="true"
            />

            {/* Photo Layer with translateZ 60px */}
            <div
              className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden mb-4 border border-white/10 group bg-[#07080F]"
              style={{ transform: "translateZ(60px)", transformStyle: "preserve-3d" }}
            >
              <Image
                src="/profile.webp"
                alt="MD. Asif Iqbal — Software Engineer"
                fill
                priority
                sizes="(max-width: 768px) 340px, 400px"
                className="object-cover object-top filter brightness-95 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080F] via-transparent to-transparent opacity-75" />

              {/* Status Badge with translateZ 30px */}
              <div
                className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-2 rounded-xl bg-[#07080F]/85 backdrop-blur-md border border-white/10"
                style={{ transform: "translateZ(30px)" }}
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#7CF2D4] animate-pulse" />
                  <span className="text-xs font-semibold text-[#F4F6FF]">
                    Open to high-impact roles
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[#A98BFF]">
                  Dhaka, BD
                </span>
              </div>
            </div>

            {/* Name Block with translateZ 40px */}
            <div
              className="space-y-1.5 px-1"
              style={{ transform: "translateZ(40px)" }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#F4F6FF] font-heading">
                    {RESUME_DATA.personal.name}
                  </h3>
                  <p className="text-xs text-[#7CF2D4] font-mono font-medium">
                    Software Engineer
                  </p>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[#F4F6FF]">
                  4+ Yrs XP
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: THE READING PANEL (7 cols) */}
        <div className="lg:col-span-7">
          <ScrollReveal delay={0.2} className="reading-panel space-y-6">
            {/* Paragraph 1: 2 to 3 lines, solid colors */}
            <p className="max-reading-width text-base sm:text-lg text-[#C9CEE0] leading-[1.75] font-sans">
              <strong className="text-[#F4F6FF] font-semibold">Software Engineer with 4+ years</strong> building production-grade web applications with the MERN stack, Next.js, TypeScript and Nest.js across 3 technology companies.
            </p>

            {/* Paragraph 2: 2 to 3 lines, solid colors */}
            <p className="max-reading-width text-base sm:text-lg text-[#C9CEE0] leading-[1.75] font-sans">
              Focus on clean maintainable code, secure REST APIs and strict RBAC security, from AI-driven candidate screening with Google Gemini to enterprise POS/ERP systems and the Bridge to Bangladesh community platform.
            </p>

            {/* 3 Animated Stat Tiles (3D slabs, count-up) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              <StatSlab
                value={30}
                suffix="%"
                label="faster MongoDB queries"
              />
              <StatSlab
                value={35}
                suffix="%"
                label="faster page loads"
              />
              <StatSlab
                value={80}
                suffix="%+"
                label="test coverage"
              />
            </div>

            {/* Tag Chips (44px tap height, solid dark chips, light text) */}
            <div className="pt-2">
              <div className="text-xs font-mono uppercase text-[#C9CEE0]/70 mb-3 tracking-wider">
                CORE ARCHITECTURE &amp; METHODOLOGIES
              </div>
              <div className="flex flex-wrap gap-2.5">
                {RESUME_DATA.aboutTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3.5 py-2 min-h-[44px] rounded-xl bg-[#14182C] border border-white/10 text-xs font-mono font-medium text-[#F4F6FF] hover:border-[#7CF2D4]/40 transition-colors select-none"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs: Magnetic Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <MagneticButton
                variant="primary"
                href="#projects"
                ariaLabel="Explore Projects"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="w-4 h-4 text-[#07080F]" />
              </MagneticButton>

              <MagneticButton
                variant="rotating-border"
                href={RESUME_DATA.personal.social.resumePdf}
                download="Md_Asif_Iqbal_CV.pdf"
                ariaLabel="Download Full Resume"
              >
                <Download className="w-4 h-4 text-[#7CF2D4]" />
                <span>Full Resume</span>
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
