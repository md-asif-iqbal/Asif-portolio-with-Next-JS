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

const SECTION_ACCENT = "#C4B0FF";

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

  // Update 3D coordinates based on current rotation
  const updateRotation = useCallback(() => {
    setTags((prevTags) => {
      const cosX = Math.cos(rotation.current.rx);
      const sinX = Math.sin(rotation.current.rx);
      const cosY = Math.cos(rotation.current.ry);
      const sinY = Math.sin(rotation.current.ry);

      return prevTags.map((tag) => {
        // Rotate around Y
        const x1 = tag.x * cosY + tag.z * sinY;
        const z1 = -tag.x * sinY + tag.z * cosY;

        // Rotate around X
        const y2 = tag.y * cosX - z1 * sinX;
        const z2 = tag.y * sinX + z1 * cosX;

        // Perspective scale & depth opacity
        const scale = (z2 + sphereRadius * 1.5) / (sphereRadius * 2.5);
        const opacity = Math.max(0.2, (z2 + sphereRadius) / (sphereRadius * 2));

        return {
          ...tag,
          x: x1,
          y: y2,
          z: z2,
          scale: Math.max(0.65, Math.min(1.2, scale)),
          opacity: Math.min(1, Math.max(0.2, opacity)),
        };
      });
    });
  }, [sphereRadius]);

  // Animation frame loop
  useEffect(() => {
    let animationId: number;

    const loop = () => {
      if (!mousePos.current.isDragging) {
        rotation.current.rx *= 0.98;
        rotation.current.ry *= 0.98;

        if (Math.abs(rotation.current.rx) < 0.001) rotation.current.rx = 0.0012;
        if (Math.abs(rotation.current.ry) < 0.001) rotation.current.ry = 0.0018;
      }
      updateRotation();
      animationId = requestAnimationFrame(loop);
    };

    animationId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animationId);
  }, [updateRotation]);

  // Pointer drag interactions
  const handleMouseDown = (e: React.MouseEvent) => {
    mousePos.current = {
      x: e.clientX,
      y: e.clientY,
      isDragging: true,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!mousePos.current.isDragging) return;
    const dx = e.clientX - mousePos.current.x;
    const dy = e.clientY - mousePos.current.y;

    rotation.current.ry = dx * 0.0003;
    rotation.current.rx = -dy * 0.0003;

    mousePos.current.x = e.clientX;
    mousePos.current.y = e.clientY;
  };

  const handleMouseUp = () => {
    mousePos.current.isDragging = false;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      mousePos.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        isDragging: true,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!mousePos.current.isDragging || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - mousePos.current.x;
    const dy = e.touches[0].clientY - mousePos.current.y;

    rotation.current.ry = dx * 0.0003;
    rotation.current.rx = -dy * 0.0003;

    mousePos.current.x = e.touches[0].clientX;
    mousePos.current.y = e.touches[0].clientY;
  };

  const handleTouchEnd = () => {
    mousePos.current.isDragging = false;
  };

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
      {/* Central atmospheric glow - solid accent with blur */}
      <div className="absolute w-56 h-56 rounded-full bg-[#C4B0FF]/10 blur-3xl pointer-events-none" />

      {/* Orbit helper rings */}
      <div className="absolute w-[360px] h-[360px] rounded-full border border-white/5 pointer-events-none rotate-45" />
      <div className="absolute w-[420px] h-[420px] rounded-full border border-dashed border-[#C4B0FF]/20 pointer-events-none -rotate-12" />

      {/* Draggable hint */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[11px] font-mono uppercase tracking-widest text-[#D5DAEA]/50 pointer-events-none">
        ⇄ Drag to rotate 3D sphere
      </div>

      {/* 3D Floating Tags */}
      {tags.map((tag) => {
        const isHovered = hoveredTag === tag.name;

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
              backgroundColor: isHovered ? "rgba(40, 26, 77, 0.95)" : "rgba(40, 26, 77, 0.7)",
              borderColor: isHovered ? SECTION_ACCENT : "rgba(255, 255, 255, 0.14)",
              color: isHovered ? "#F4F6FF" : "#D5DAEA",
              boxShadow: isHovered ? `0 0 20px ${SECTION_ACCENT}50` : "0 4px 12px rgba(0,0,0,0.4)",
              transition: isHovered ? "transform 0.15s ease, opacity 0.15s ease" : "none",
            }}
            className="absolute px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md border shadow-lg cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: SECTION_ACCENT }}
            />
            <span>{tag.name}</span>
          </div>
        );
      })}
    </div>
  );
}
