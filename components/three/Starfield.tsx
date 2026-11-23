"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface StarfieldProps {
  isReducedMotion?: boolean;
  accent?: string;
}

export default function Starfield({ isReducedMotion = false, accent = "#7CF2D4" }: StarfieldProps) {
  const layer1Ref = useRef<THREE.Points>(null);
  const layer2Ref = useRef<THREE.Points>(null);
  const layer3Ref = useRef<THREE.Points>(null);
  const gridRef = useRef<THREE.GridHelper>(null);

  // Generate 3 parallax layers with tiny stars
  const generateStars = (count: number, zMin: number, zMax: number) => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 80;
      pos[i * 3 + 2] = zMin + Math.random() * (zMax - zMin);
    }
    return pos;
  };

  const l1Positions = useMemo(() => generateStars(600, -5, 5), []);
  const l2Positions = useMemo(() => generateStars(800, -15, -5), []);
  const l3Positions = useMemo(() => generateStars(1000, -30, -15), []);

  useFrame((_, delta) => {
    if (isReducedMotion) return;

    // Upward parallax drift at different speeds
    if (layer1Ref.current) {
      const pos = layer1Ref.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = pos.array as Float32Array;
      for (let i = 0; i < 600; i++) {
        arr[i * 3 + 1] += delta * 0.8;
        if (arr[i * 3 + 1] > 40) arr[i * 3 + 1] = -40;
      }
      pos.needsUpdate = true;
    }

    if (layer2Ref.current) {
      const pos = layer2Ref.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = pos.array as Float32Array;
      for (let i = 0; i < 800; i++) {
        arr[i * 3 + 1] += delta * 0.5;
        if (arr[i * 3 + 1] > 40) arr[i * 3 + 1] = -40;
      }
      pos.needsUpdate = true;
    }

    if (layer3Ref.current) {
      const pos = layer3Ref.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = pos.array as Float32Array;
      for (let i = 0; i < 1000; i++) {
        arr[i * 3 + 1] += delta * 0.25;
        if (arr[i * 3 + 1] > 40) arr[i * 3 + 1] = -40;
      }
      pos.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Layer 1 (Nearest, tiny, low opacity) */}
      <points ref={layer1Ref}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[l1Positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color={accent}
          transparent
          opacity={0.4}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Layer 2 (Mid-distance) */}
      <points ref={layer2Ref}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[l2Positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          color="#F4F6FF"
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Layer 3 (Deep background) */}
      <points ref={layer3Ref}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[l3Positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          color={accent}
          transparent
          opacity={0.25}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Perspective Grid Floor fading into distance */}
      <gridHelper
        ref={gridRef}
        args={[80, 40, accent, "#101528"]}
        position={[0, -22, -10]}
        rotation={[0, 0, 0]}
      />

      {/* Faint ambient light ray */}
      <mesh position={[-12, 10, -15]} rotation={[0.4, -0.3, -0.6]}>
        <planeGeometry args={[18, 45]} />
        <meshBasicMaterial
          color={accent}
          transparent
          opacity={0.02}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
