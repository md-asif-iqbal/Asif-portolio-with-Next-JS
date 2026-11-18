"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { RESUME_DATA } from "@/data/resume";

interface TagItem {
  name: string;
  category: string;
  x: number;
  y: number;
  z: number;
  scale: number;
  opacity: number;
}

const CATEGORY_COLORS: Record<string, string> = {
  frontend: "#7CF2D4",
  backend: "#A98BFF",
  database: "#7CF2D4",
  languages: "#FF8A5B",
  security: "#A98BFF",
  devops: "#7CF2D4",
  ai: "#FF8A5B",
  testing: "#A98BFF",
};

export default function SkillSphere3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tags, setTags] = useState<TagItem[]>([]);
  const [hoveredTag, setHoveredTag] = useState<string | null>(null);

  // Rotation angles & momentum
  const rotation = useRef({ rx: 0.002, ry: 0.003 });
  const mousePos = useRef({ x: 0, y: 0, isDragging: false });
  const sphereRadius = 200;

  // Initialize tags on a Fibonacci sphere
  useEffect(() => {
    const rawTags = RESUME_DATA.skillSphereTags;
    const count = rawTags.length;
    const initialTags: TagItem[] = [];

    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      initialTags.push({
        name: rawTags[i].name,
        category: rawTags[i].category,
        x: x * sphereRadius,
        y: y * sphereRadius,
        z: z * sphereRadius,
        scale: 1,
        opacity: 1,
      });
    }

    setTags(initialTags);
  }, []);

  // Animation loop with mouse drag momentum
  useEffect(() => {
    let animationFrameId: number;

    const animate = () => {
      setTags((prevTags) => {
        if (prevTags.length === 0) return prevTags;

        const sinX = Math.sin(rotation.current.rx);
        const cosX = Math.cos(rotation.current.rx);
        const sinY = Math.sin(rotation.current.ry);
        const cosY = Math.cos(rotation.current.ry);

        return prevTags.map((tag) => {
          // Rotate around Y axis
          const x1 = tag.x * cosY - tag.z * sinY;
          const z1 = tag.z * cosY + tag.x * sinY;

          // Rotate around X axis
          const y2 = tag.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + tag.y * sinX;

          // Perspective depth calculation
          const depth = (z2 + sphereRadius) / (sphereRadius * 2);
          const scale = Math.max(0.65, Math.min(1.25, 0.75 + depth * 0.45));
          const opacity = Math.max(0.25, Math.min(1, 0.35 + depth * 0.65));

          return {
            ...tag,
            x: x1,
            y: y2,
            z: z2,
            scale,
            opacity,
          };
        });
      });

      // Gradually decay drag momentum back to gentle idle drift
      if (!mousePos.current.isDragging) {
        rotation.current.rx *= 0.96;
        rotation.current.ry *= 0.96;
        if (Math.abs(rotation.current.rx) < 0.001) rotation.current.rx = 0.0015;
        if (Math.abs(rotation.current.ry) < 0.001) rotation.current.ry = 0.0025;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  // Drag handlers
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    mousePos.current.isDragging = true;
    mousePos.current.x = e.clientX;
    mousePos.current.y = e.clientY;
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!mousePos.current.isDragging) return;
    const dx = e.clientX - mousePos.current.x;
    const dy = e.clientY - mousePos.current.y;

    rotation.current.ry = dx * 0.00035;
    rotation.current.rx = -dy * 0.00035;

    mousePos.current.x = e.clientX;
    mousePos.current.y = e.clientY;
  }, []);

  const handleMouseUp = useCallback(() => {
    mousePos.current.isDragging = false;
  }, []);

  // Touch handlers for mobile
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      mousePos.current.isDragging = true;
      mousePos.current.x = e.touches[0].clientX;
      mousePos.current.y = e.touches[0].clientY;
    }
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!mousePos.current.isDragging || e.touches.length === 0) return;
    const dx = e.touches[0].clientX - mousePos.current.x;
    const dy = e.touches[0].clientY - mousePos.current.y;

    rotation.current.ry = dx * 0.00045;
    rotation.current.rx = -dy * 0.00045;

    mousePos.current.x = e.touches[0].clientX;
    mousePos.current.y = e.touches[0].clientY;
  }, []);

  const handleTouchEnd = useCallback(() => {
    mousePos.current.isDragging = false;
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-[450px] sm:h-[500px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none overflow-hidden"
    >
      {/* Central atmospheric glow */}
      <div className="absolute w-56 h-56 rounded-full bg-gradient-to-tr from-[#7CF2D4]/10 via-[#A98BFF]/10 to-transparent blur-3xl pointer-events-none" />

      {/* Orbit helper rings */}
      <div className="absolute w-[360px] h-[360px] rounded-full border border-white/5 pointer-events-none rotate-45" />
      <div className="absolute w-[420px] h-[420px] rounded-full border border-dashed border-[#7CF2D4]/10 pointer-events-none -rotate-12" />

      {/* Draggable hint */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[11px] font-mono uppercase tracking-widest text-[#C9CEE0]/50 pointer-events-none">
        ⇄ Drag to rotate 3D sphere
      </div>

      {/* 3D Floating Tags */}
      {tags.map((tag) => {
        const isHovered = hoveredTag === tag.name;
        const color = CATEGORY_COLORS[tag.category] || "#7CF2D4";

        return (
          <div
            key={tag.name}
            onMouseEnter={() => setHoveredTag(tag.name)}
            onMouseLeave={() => setHoveredTag(null)}
            style={{
              transform: `translate3d(${tag.x}px, ${tag.y}px, ${tag.z}px) scale(${
                isHovered ? tag.scale * 1.3 : tag.scale
              })`,
              opacity: isHovered ? 1 : tag.opacity,
              zIndex: Math.floor(tag.z + sphereRadius),
              backgroundColor: isHovered ? "rgba(20, 24, 44, 0.95)" : "rgba(20, 24, 44, 0.7)",
              borderColor: isHovered ? color : "rgba(255, 255, 255, 0.12)",
              color: isHovered ? "#F4F6FF" : "#C9CEE0",
              boxShadow: isHovered ? `0 0 20px ${color}60` : "0 4px 12px rgba(0,0,0,0.4)",
              transition: isHovered ? "transform 0.15s ease, opacity 0.15s ease" : "none",
            }}
            className="absolute px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md border shadow-lg cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: color }}
            />
            <span>{tag.name}</span>
          </div>
        );
      })}
    </div>
  );
}
