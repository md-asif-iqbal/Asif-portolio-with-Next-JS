"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface StarfieldProps {
  count?: number;
  isReducedMotion?: boolean;
}

export default function Starfield({ count = 1800, isReducedMotion = false }: StarfieldProps) {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate particle positions, colors, and speeds
  const { positions, colors, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const spd = new Float32Array(count);

    const color1 = new THREE.Color("#7CF2D4"); // mint
    const color2 = new THREE.Color("#A98BFF"); // violet
    const color3 = new THREE.Color("#F4F6FF"); // white

    for (let i = 0; i < count; i++) {
      // Spread in a large 3D volume
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40 - 5;

      // Color selection
      const r = Math.random();
      const c = r < 0.4 ? color1 : r < 0.75 ? color2 : color3;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;

      // Upward drift speeds
      spd[i] = 0.02 + Math.random() * 0.04;
    }

    return { positions: pos, colors: col, speeds: spd };
  }, [count]);

  useFrame((_, delta) => {
    if (isReducedMotion || !pointsRef.current) return;

    const positionsAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const array = positionsAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      // Drift slowly upward
      array[i * 3 + 1] += speeds[i] * delta * 25;

      // Wrap around when exiting top bounds
      if (array[i * 3 + 1] > 30) {
        array[i * 3 + 1] = -30;
      }
    }

    positionsAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        vertexColors
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
