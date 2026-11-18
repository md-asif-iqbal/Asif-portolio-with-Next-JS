"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface StarfieldProps {
  isReducedMotion?: boolean;
}

export default function Starfield({ isReducedMotion = false }: StarfieldProps) {
  const layer1Ref = useRef<THREE.Points>(null);
  const layer2Ref = useRef<THREE.Points>(null);
  const layer3Ref = useRef<THREE.Points>(null);
  const gridRef = useRef<THREE.GridHelper>(null);

  // Generate 3 parallax layers with tiny, dim stars so they never look like text noise
  const generateStars = (count: number, zMin: number, zMax: number) => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const mint = new THREE.Color("#7CF2D4");
    const violet = new THREE.Color("#A98BFF");
    const white = new THREE.Color("#F4F6FF");

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 80;
      pos[i * 3 + 2] = zMin + Math.random() * (zMax - zMin);

      const r = Math.random();
      const c = r < 0.4 ? mint : r < 0.75 ? violet : white;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  };

  const l1 = useMemo(() => generateStars(600, -5, 5), []);
  const l2 = useMemo(() => generateStars(800, -15, -5), []);
  const l3 = useMemo(() => generateStars(1000, -30, -15), []);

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
          <bufferAttribute attach="attributes-position" args={[l1.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[l1.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          vertexColors
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Layer 2 (Mid-distance) */}
      <points ref={layer2Ref}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[l2.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[l2.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          vertexColors
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Layer 3 (Deep background) */}
      <points ref={layer3Ref}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[l3.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[l3.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          vertexColors
          transparent
          opacity={0.25}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Perspective Grid Floor fading into distance */}
      <gridHelper
        ref={gridRef}
        args={[80, 40, "#A98BFF", "#14182C"]}
        position={[0, -22, -10]}
        rotation={[0, 0, 0]}
      />

      {/* Faint ambient light rays */}
      <mesh position={[-12, 10, -15]} rotation={[0.4, -0.3, -0.6]}>
        <planeGeometry args={[18, 45]} />
        <meshBasicMaterial
          color="#7CF2D4"
          transparent
          opacity={0.02}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[14, 12, -18]} rotation={[-0.3, 0.4, 0.5]}>
        <planeGeometry args={[16, 45]} />
        <meshBasicMaterial
          color="#A98BFF"
          transparent
          opacity={0.018}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
