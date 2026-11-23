"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  triggerHook?: string; // e.g. "top 85%"
  delay?: number;
  as?: React.ElementType;
}

export function ScrollReveal({
  children,
  className = "",
  stagger = 0.12,
  triggerHook = "top 85%",
  delay = 0,
  as: Component = "div",
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      gsap.fromTo(
        el,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          delay,
          scrollTrigger: {
            trigger: el,
            start: triggerHook,
            once: true,
          },
        }
      );
      return;
    }

    const targets = el.children.length > 0 ? Array.from(el.children) : [el];

    // GSAP ScrollTrigger opacity + transform only, no filter blur
    gsap.fromTo(
      targets,
      {
        opacity: 0,
        y: 40,
        scale: 0.98,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "power2.out",
        stagger,
        delay,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: triggerHook,
          once: true,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill();
      });
    };
  }, [stagger, triggerHook, delay]);

  return (
    <Component
      ref={containerRef}
      className={`will-change-transform ${className}`}
    >
      {children}
    </Component>
  );
}

/**
 * Headings: line-by-line reveal from a masked overflow box
 */
export function HeadingReveal({
  children,
  className = "",
  as: Tag = "h2",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  delay?: number;
}) {
  const maskRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mask = maskRef.current;
    const text = textRef.current;
    if (!mask || !text) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      gsap.fromTo(text, { opacity: 0 }, { opacity: 1, duration: 0.8, delay });
      return;
    }

    gsap.fromTo(
      text,
      { y: "115%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        delay,
        scrollTrigger: {
          trigger: mask,
          start: "top 88%",
          once: true,
        },
      }
    );
  }, [delay]);

  return (
    <div ref={maskRef} className="overflow-hidden inline-block leading-tight">
      <Tag ref={textRef} className={`${className} transform-gpu will-change-transform`}>
        {children}
      </Tag>
    </div>
  );
}

/**
 * Images: clip-path reveal from bottom with inner scale 1.1 to 1
 */
export function ImageReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      gsap.fromTo(container, { opacity: 0 }, { opacity: 1, duration: 0.8, delay });
      return;
    }

    gsap.fromTo(
      container,
      { clipPath: "inset(100% 0% 0% 0%)", opacity: 0 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        duration: 1.1,
        ease: "power3.out",
        delay,
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
          once: true,
        },
      }
    );

    gsap.fromTo(
      inner,
      { scale: 1.1 },
      {
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
        delay,
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
          once: true,
        },
      }
    );
  }, [delay]);

  return (
    <div ref={containerRef} className={`overflow-hidden relative will-change-transform ${className}`}>
      <div ref={innerRef} className="w-full h-full">
        {children}
      </div>
    </div>
  );
}
