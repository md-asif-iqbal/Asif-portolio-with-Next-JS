"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CircuitBackgroundProps {
  pointer: { x: number; y: number };
  isReducedMotion?: boolean;
}

interface Pulse {
  x: number;
  y: number;
  z: number;
  dirX: number;
  dirY: number;
  speed: number;
  length: number;
  progress: number;
  maxProgress: number;
}

interface VerticalStreak {
  x: number;
  y: number;
  z: number;
  length: number;
  speed: number;
}

export default function CircuitBackground({
  pointer,
  isReducedMotion = false,
}: CircuitBackgroundProps) {
  const tracesGroupRef = useRef<THREE.Group>(null);
  const pulsesMeshRef = useRef<THREE.LineSegments>(null);
  const streaksMeshRef = useRef<THREE.LineSegments>(null);

  // Generate PCB circuit traces (orthogonal and 45-degree segments)
  const { linePositions, padPositions, traceSegments } = useMemo(() => {
    const lines: number[] = [];
    const pads: [number, number, number][] = [];
    const segments: { start: [number, number]; end: [number, number] }[] = [];

    // Create a 14x14 grid of candidate nodes
    const cols = 16;
    const rows = 14;
    const stepX = 4.2;
    const stepY = 3.8;
    const originX = -((cols - 1) * stepX) / 2;
    const originY = -((rows - 1) * stepY) / 2;

    const zPlane = -18; // Far-away plane

    // Generate circuit paths
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x1 = originX + c * stepX + (Math.sin(r * 2.3) * 0.8);
        const y1 = originY + r * stepY + (Math.cos(c * 1.7) * 0.8);

        // Add junction node pad on some nodes
        if ((r + c) % 3 === 0) {
          pads.push([x1, y1, zPlane]);
        }

        // Horizontal or 45-deg trace to right
        if (c < cols - 1 && (r * 7 + c * 3) % 2 === 0) {
          const is45 = (r + c) % 5 === 0 && r < rows - 1;
          const x2 = originX + (c + 1) * stepX;
          const y2 = is45 ? originY + (r + 1) * stepY : y1;

          lines.push(x1, y1, zPlane, x2, y2, zPlane);
          segments.push({ start: [x1, y1], end: [x2, y2] });
        }

        // Vertical trace to top
        if (r < rows - 1 && (r * 3 + c * 5) % 2 === 0) {
          const x2 = x1;
          const y2 = originY + (r + 1) * stepY;

          lines.push(x1, y1, zPlane, x2, y2, zPlane);
          segments.push({ start: [x1, y1], end: [x2, y2] });
        }
      }
    }

    return {
      linePositions: new Float32Array(lines),
      padPositions: pads,
      traceSegments: segments,
    };
  }, []);

  // Initialize pulses (6 active pulses travelling along traces)
  const pulses = useMemo<Pulse[]>(() => {
    const list: Pulse[] = [];
    for (let i = 0; i < 7; i++) {
      const seg = traceSegments[i * 4 % traceSegments.length] || { start: [0, 0], end: [4, 0] };
      const dx = seg.end[0] - seg.start[0];
      const dy = seg.end[1] - seg.start[1];
      const dist = Math.hypot(dx, dy) || 1;

      list.push({
        x: seg.start[0],
        y: seg.start[1],
        z: -17.9,
        dirX: dx / dist,
        dirY: dy / dist,
        speed: 3.5 + Math.random() * 2.5,
        length: 1.2,
        progress: 0,
        maxProgress: dist,
      });
    }
    return list;
  }, [traceSegments]);

  // Antigravity vertical light streaks
  const verticalStreaks = useMemo<VerticalStreak[]>(() => {
    const list: VerticalStreak[] = [];
    for (let i = 0; i < 12; i++) {
      list.push({
        x: (Math.random() - 0.5) * 50,
        y: (Math.random() - 0.5) * 40,
        z: -6 - Math.random() * 12,
        length: 2 + Math.random() * 3.5,
        speed: 1.5 + Math.random() * 2.5,
      });
    }
    return list;
  }, []);

  // Buffers for dynamic pulses and streaks
  const pulseLinesPos = useMemo(() => new Float32Array(pulses.length * 6), [pulses.length]);
  const streakLinesPos = useMemo(() => new Float32Array(verticalStreaks.length * 6), [verticalStreaks.length]);

  useFrame((_, delta) => {
    if (!tracesGroupRef.current) return;

    // Parallax at 0.15x camera motion
    const targetParallaxX = pointer.x * 1.5 * 0.15;
    const targetParallaxY = pointer.y * 1.2 * 0.15;
    tracesGroupRef.current.position.x += (targetParallaxX - tracesGroupRef.current.position.x) * 0.05;
    tracesGroupRef.current.position.y += (targetParallaxY - tracesGroupRef.current.position.y) * 0.05;

    if (isReducedMotion) return;

    // Update Pulses along traces
    const pointerWorldX = pointer.x * 15;
    const pointerWorldY = pointer.y * 10;

    for (let i = 0; i < pulses.length; i++) {
      const p = pulses[i];

      // Proximity check to cursor: speeds up if within 4 units
      const distToCursor = Math.hypot(p.x - pointerWorldX, p.y - pointerWorldY);
      const speedMultiplier = distToCursor < 4 ? 1.8 : 1.0;

      p.progress += p.speed * speedMultiplier * delta;

      if (p.progress >= p.maxProgress) {
        // Pick new segment
        const nextSeg = traceSegments[Math.floor(Math.random() * traceSegments.length)];
        const dx = nextSeg.end[0] - nextSeg.start[0];
        const dy = nextSeg.end[1] - nextSeg.start[1];
        const dist = Math.hypot(dx, dy) || 1;

        p.x = nextSeg.start[0];
        p.y = nextSeg.start[1];
        p.dirX = dx / dist;
        p.dirY = dy / dist;
        p.progress = 0;
        p.maxProgress = dist;
      }

      const headX = p.x + p.dirX * p.progress;
      const headY = p.y + p.dirY * p.progress;
      const tailProgress = Math.max(0, p.progress - p.length);
      const tailX = p.x + p.dirX * tailProgress;
      const tailY = p.y + p.dirY * tailProgress;

      pulseLinesPos[i * 6] = tailX;
      pulseLinesPos[i * 6 + 1] = tailY;
      pulseLinesPos[i * 6 + 2] = p.z;
      pulseLinesPos[i * 6 + 3] = headX;
      pulseLinesPos[i * 6 + 4] = headY;
      pulseLinesPos[i * 6 + 5] = p.z;
    }

    if (pulsesMeshRef.current) {
      pulsesMeshRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Update Vertical Light Streaks (antigravity rising)
    for (let i = 0; i < verticalStreaks.length; i++) {
      const s = verticalStreaks[i];
      s.y += s.speed * delta;
      if (s.y > 25) s.y = -25;

      streakLinesPos[i * 6] = s.x;
      streakLinesPos[i * 6 + 1] = s.y;
      streakLinesPos[i * 6 + 2] = s.z;
      streakLinesPos[i * 6 + 3] = s.x;
      streakLinesPos[i * 6 + 4] = s.y + s.length;
      streakLinesPos[i * 6 + 5] = s.z;
    }

    if (streaksMeshRef.current) {
      streaksMeshRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Circuit Traces Group */}
      <group ref={tracesGroupRef}>
        {/* Base dim traces */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[linePositions, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color="#7CF2D4"
            transparent
            opacity={0.06}
            depthWrite={false}
          />
        </lineSegments>

        {/* Junction Node Pads */}
        {padPositions.slice(0, 40).map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <circleGeometry args={[0.07, 8]} />
            <meshBasicMaterial
              color="#7CF2D4"
              transparent
              opacity={0.22}
              depthWrite={false}
            />
          </mesh>
        ))}

        {/* Dynamic bright travelling pulses */}
        <lineSegments ref={pulsesMeshRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[pulseLinesPos, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color="#7CF2D4"
            transparent
            opacity={0.9}
            depthWrite={false}
          />
        </lineSegments>
      </group>

      {/* Antigravity Rising Vertical Light Streaks */}
      <lineSegments ref={streaksMeshRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[streakLinesPos, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#7CF2D4"
          transparent
          opacity={0.25}
          depthWrite={false}
        />
      </lineSegments>

      {/* Very faint perspective floor grid */}
      <gridHelper
        args={[80, 40, "#7CF2D4", "#0E1226"]}
        position={[0, -22, -10]}
      />
    </group>
  );
}
