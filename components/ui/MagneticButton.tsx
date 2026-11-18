"use client";

import React, { useRef, useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  href?: string;
  download?: string;
  target?: string;
  rel?: string;
  variant?: "primary" | "secondary" | "rotating-border" | "ghost";
  ariaLabel?: string;
}

export default function MagneticButton({
  children,
  className,
  onClick,
  href,
  download,
  target,
  rel,
  variant = "primary",
  ariaLabel,
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    // 35% magnetic pull
    setPosition({ x: x * 0.35, y: y * 0.35 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-[#7CF2D4] to-[#A98BFF] text-[#07080F] font-bold shadow-[0_0_25px_rgba(124,242,212,0.35)] hover:shadow-[0_0_35px_rgba(169,139,255,0.5)]",
    secondary:
      "bg-[#14182C] text-[#F4F6FF] border border-white/15 hover:border-[#7CF2D4]/50 shadow-lg hover:shadow-[0_0_20px_rgba(124,242,212,0.15)]",
    "rotating-border":
      "rotating-gradient-button bg-[#0E1226] text-[#F4F6FF] font-semibold shadow-lg hover:shadow-[0_0_25px_rgba(124,242,212,0.25)]",
    ghost:
      "bg-white/5 text-[#C9CEE0] border border-white/10 hover:border-[#7CF2D4]/40 hover:text-[#F4F6FF]",
  };

  const sharedStyle: React.CSSProperties = {
    transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
    transition: position.x === 0 ? "transform 0.4s cubic-bezier(0.2, 1, 0.3, 1)" : "none",
  };

  const content = (
    <div
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={sharedStyle}
      className={cn(
        "inline-flex items-center justify-center gap-2.5 px-6 py-3 min-h-[44px] rounded-xl text-sm font-semibold transition-colors duration-200 cursor-pointer select-none",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className="inline-block"
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="inline-block focus:outline-none"
    >
      {content}
    </button>
  );
}
