"use client";

import React, { useRef, useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  scale?: number;
  floatingAnimation?: "none" | "slow" | "slight" | "delayed";
  glareEffect?: boolean;
}

export default function TiltCard({
  children,
  className,
  maxTilt = 8,
  scale = 1.02,
  floatingAnimation = "slight",
  glareEffect = true,
  ...props
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50, opacity: 0 });
  const [elevation, setElevation] = useState(0); // 0 to 1
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setTransform(
      `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`
    );
    setElevation(1);

    if (glareEffect) {
      const glareX = (x / rect.width) * 100;
      const glareY = (y / rect.height) * 100;
      setGlarePosition({ x: glareX, y: glareY, opacity: 0.16 });
    }
  };

  const handleMouseLeave = () => {
    if (isTouch) return;
    setTransform("perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
    setGlarePosition((prev) => ({ ...prev, opacity: 0 }));
    setElevation(0);
  };

  const floatClass =
    floatingAnimation === "slow"
      ? "animate-float-slow"
      : floatingAnimation === "slight"
      ? "animate-float-slight"
      : floatingAnimation === "delayed"
      ? "animate-float-delayed"
      : "";

  // Dynamic shadow: shrinks and tightens as elevation increases (antigravity lift effect)
  const shadowStyle = elevation > 0
    ? "0 25px 50px -12px rgba(0, 0, 0, 0.75), 0 0 20px rgba(124, 242, 212, 0.08)"
    : "0 10px 30px -10px rgba(0, 0, 0, 0.5)";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transform || undefined,
        boxShadow: shadowStyle,
        transition: transform ? "transform 0.12s ease-out, box-shadow 0.3s ease" : "transform 0.5s ease-out, box-shadow 0.4s ease",
        transformStyle: "preserve-3d",
      }}
      className={cn(
        "relative rounded-3xl overflow-hidden will-change-transform",
        floatClass,
        className
      )}
      {...props}
    >
      {/* Glare effect - single solid highlight with blur */}
      {glareEffect && !isTouch && (
        <div
          className="absolute inset-0 pointer-events-none z-20 overflow-hidden rounded-3xl"
          aria-hidden="true"
        >
          <div
            className="absolute w-44 h-44 rounded-full bg-white blur-3xl -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 pointer-events-none"
            style={{
              left: `${glarePosition.x}%`,
              top: `${glarePosition.y}%`,
              opacity: glarePosition.opacity * 0.35,
            }}
          />
        </div>
      )}

      {children}
    </div>
  );
}
