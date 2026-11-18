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
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024 || window.matchMedia("(pointer: coarse)").matches);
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

    const handleVisibility = () => {
      setIsTabHidden(document.hidden);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setPointer({ x, y });
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const x = (touch.clientX / window.innerWidth) * 2 - 1;
        const y = -(touch.clientY / window.innerHeight) * 2 + 1;
        setPointer({ x: x * 0.6, y: y * 0.6 });
      }
    };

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
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
      style={{ background: "#07080F" }}
      aria-hidden="true"
    >
      {/* Skeleton preloader before WebGL mounts */}
      {!mounted && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#07080F]">
          <div className="relative flex items-center justify-center">
            <div className="w-20 h-20 rounded-full border border-[#7CF2D4]/30 animate-ping opacity-30" />
            <div className="absolute w-12 h-12 rounded-full border border-[#A98BFF]/40 animate-pulse" />
            <div className="absolute w-4 h-4 rounded-full bg-gradient-to-tr from-[#7CF2D4] to-[#A98BFF]" />
          </div>
        </div>
      )}

      {mounted && !isTabHidden && (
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

      {/* Depth Scrim to ensure 100% Reading Zone text clarity */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(7, 8, 15, 0.2) 0%, rgba(7, 8, 15, 0.6) 70%, rgba(7, 8, 15, 0.95) 100%)",
        }}
      />
    </div>
  );
}
