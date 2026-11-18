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
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`
    );

    if (glareEffect) {
      const glareX = (x / rect.width) * 100;
      const glareY = (y / rect.height) * 100;
      setGlarePosition({ x: glareX, y: glareY, opacity: 0.18 });
    }
  };

  const handleMouseLeave = () => {
    if (isTouch) return;
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
    setGlarePosition((prev) => ({ ...prev, opacity: 0 }));
  };

  const floatClass =
    floatingAnimation === "slow"
      ? "animate-float-slow"
      : floatingAnimation === "slight"
      ? "animate-float-slight"
      : floatingAnimation === "delayed"
      ? "animate-float-delayed"
      : "";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transform || undefined,
        transition: transform ? "transform 0.15s ease-out" : "transform 0.5s ease-out",
        transformStyle: "preserve-3d",
      }}
      className={cn(
        "relative rounded-2xl glass-card overflow-hidden",
        floatClass,
        className
      )}
      {...props}
    >
      {/* Glare effect */}
      {glareEffect && !isTouch && (
        <div
          className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-300 rounded-2xl"
          style={{
            background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(124, 242, 212, ${glarePosition.opacity}), transparent 60%)`,
          }}
          aria-hidden="true"
        />
      )}

      {children}
    </div>
  );
}
