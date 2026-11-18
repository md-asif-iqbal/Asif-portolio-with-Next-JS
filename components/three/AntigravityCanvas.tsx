"use client";

import { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import { Canvas } from "@react-three/fiber";

// Dynamically import Scene to avoid SSR issues
const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
});

export default function AntigravityCanvas() {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches);
    };

    const checkReducedMotion = () => {
      setIsReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    };

    checkMobile();
    checkReducedMotion();

    const handleResize = () => {
      checkMobile();
      checkReducedMotion();
    };

    // Normalized mouse pointer tracking
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setPointer({ x, y });
    };

    // Touch parallax tracking for mobile
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const x = (touch.clientX / window.innerWidth) * 2 - 1;
        const y = -(touch.clientY / window.innerHeight) * 2 + 1;
        setPointer({ x: x * 0.7, y: y * 0.7 });
      }
    };

    // Scroll progress tracking
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(1, Math.max(0, window.scrollY / totalHeight));
        setScrollProgress(progress);
      }
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
      style={{ background: "#07080F" }}
      aria-hidden="true"
    >
      {/* Lightweight skeleton / preloader before WebGL mounts */}
      {!mounted && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#07080F]">
          <div className="relative flex items-center justify-center">
            <div className="w-24 h-24 rounded-full border border-[#7CF2D4]/30 animate-ping opacity-30" />
            <div className="absolute w-16 h-16 rounded-full border border-[#A98BFF]/40 animate-pulse" />
            <div className="absolute w-6 h-6 rounded-full bg-gradient-to-tr from-[#7CF2D4] to-[#A98BFF] shadow-[0_0_20px_#7CF2D4]" />
          </div>
        </div>
      )}

      {mounted && (
        <Canvas
          camera={{ position: [0, 0, 12], fov: 45, near: 0.1, far: 100 }}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: "high-performance",
            depth: true,
            stencil: false,
          }}
          className="w-full h-full"
        >
          <Scene
            isMobile={isMobile}
            isReducedMotion={isReducedMotion}
            pointer={pointer}
            scrollProgress={scrollProgress}
          />
        </Canvas>
      )}

      {/* Subtle radial space vignette gradient over canvas */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, transparent 40%, rgba(7, 8, 15, 0.6) 80%, rgba(7, 8, 15, 0.95) 100%)",
        }}
      />
    </div>
  );
}
