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
  variant?: "primary" | "secondary" | "outline" | "ghost" | "rotating-border";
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
      "bg-[var(--accent,#7CF2D4)] text-[#07080F] border-2 border-[var(--accent,#7CF2D4)] font-bold shadow-[0_0_16px_rgba(124,242,212,0.25)] hover:bg-[#8FF6DC]",
    secondary:
      "bg-transparent text-[#F4F6FF] border-2 border-[#F4F6FF] font-semibold hover:bg-[#F4F6FF] hover:text-[#07080F]",
    outline:
      "bg-transparent text-[var(--accent,#7CF2D4)] border-2 border-[var(--accent,#7CF2D4)] font-semibold hover:bg-[var(--accent,#7CF2D4)] hover:text-[#07080F]",
    "rotating-border":
      "bg-transparent text-[var(--accent,#7CF2D4)] border-2 border-[var(--accent,#7CF2D4)] font-semibold hover:bg-[var(--accent,#7CF2D4)] hover:text-[#07080F]",
    ghost:
      "bg-white/5 text-[#D5DAEA] border border-white/10 hover:border-[var(--accent,#7CF2D4)] hover:text-[#F4F6FF]",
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
        "inline-flex items-center justify-center gap-2.5 px-6 py-3 min-h-[44px] rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer select-none active:scale-95",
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
      className="inline-block bg-transparent border-0 p-0 text-inherit cursor-pointer"
    >
      {content}
    </button>
  );
}
