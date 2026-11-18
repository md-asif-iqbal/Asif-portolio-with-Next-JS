"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FloatingDebrisProps {
  count?: number;
  isReducedMotion?: boolean;
  pointer: { x: number; y: number };
  scrollProgress: number;
}

interface DebrisItem {
  type: "icosahedron" | "torus" | "sphere" | "octahedron";
  basePos: [number, number, number];
  scale: number;
  color: string;
  wireframe?: boolean;
  speedY: number;
  sineSpeed: number;
  sineAmp: number;
  rotSpeed: [number, number, number];
  velocity: THREE.Vector3;
  repulsion: THREE.Vector3;
}

export default function FloatingDebris({
  count = 14,
  isReducedMotion = false,
  pointer,
  scrollProgress,
}: FloatingDebrisProps) {
  const groupRef = useRef<THREE.Group>(null);
  const itemsRef = useRef<(THREE.Group | null)[]>([]);

  // Position debris strictly along outer flanks (3D zones) and deep background
  const debris = useMemo<DebrisItem[]>(() => {
    const types: DebrisItem["type"][] = ["icosahedron", "torus", "sphere", "octahedron"];
    const colors = ["#7CF2D4", "#A98BFF", "#FF8A5B", "#F4F6FF"];
    const list: DebrisItem[] = [];

    for (let i = 0; i < count; i++) {
      const type = types[i % types.length];
      const color = colors[i % colors.length];

      // Keep x away from the center reading column (-3 to +3)
      const isRight = i % 2 === 0;
      const x = isRight ? 4 + Math.random() * 8 : -4 - Math.random() * 8;
      const y = (Math.random() - 0.5) * 35;
      const z = -4 - Math.random() * 12;

      list.push({
        type,
        basePos: [x, y, z],
        scale: 0.28 + Math.random() * 0.35,
        color,
        wireframe: i % 2 === 0,
        speedY: 0.15 + Math.random() * 0.35,
        sineSpeed: 0.3 + Math.random() * 0.7,
        sineAmp: 0.25 + Math.random() * 0.4,
        rotSpeed: [
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.6,
          (Math.random() - 0.5) * 0.4,
        ],
        velocity: new THREE.Vector3(),
        repulsion: new THREE.Vector3(),
      });
    }

    return list;
  }, [count]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    // Mouse pointer in approximate 3D world coordinates
    const pointerWorldX = pointer.x * 10;
    const pointerWorldY = pointer.y * 7;

    itemsRef.current.forEach((mesh, index) => {
      if (!mesh) return;
      const item = debris[index];
      if (!item) return;

      if (!isReducedMotion) {
        // Continuous upward drift + sine-wave sway
        const currentY =
          ((item.basePos[1] + time * item.speedY + scrollProgress * 14 + 25) % 50) - 25;
        const currentX =
          item.basePos[0] + Math.sin(time * item.sineSpeed + index) * item.sineAmp;
        const currentZ = item.basePos[2];

        // Antigravity physics: pointer repulsion within 1.5 units
        const dx = (currentX + item.repulsion.x) - pointerWorldX;
        const dy = (currentY + item.repulsion.y) - pointerWorldY;
        const distSq = dx * dx + dy * dy;
        const repelRadius = 3.2; // approx 1.5 world units in projected scale

        if (distSq < repelRadius * repelRadius && distSq > 0.01) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / repelRadius) * 2.5;
          const pushX = (dx / dist) * force;
          const pushY = (dy / dist) * force;

          item.velocity.x += pushX * delta * 8;
          item.velocity.y += pushY * delta * 8;
        }

        // Spring back with damping
        const springK = 3.5;
        const damping = 0.88;

        item.velocity.x += (-item.repulsion.x * springK) * delta;
        item.velocity.y += (-item.repulsion.y * springK) * delta;

        item.velocity.x *= damping;
        item.velocity.y *= damping;

        item.repulsion.x += item.velocity.x;
        item.repulsion.y += item.velocity.y;

        // Apply positions
        mesh.position.x = currentX + item.repulsion.x;
        mesh.position.y = currentY + item.repulsion.y;
        mesh.position.z = currentZ;

        // Rotation
        mesh.rotation.x += item.rotSpeed[0] * delta;
        mesh.rotation.y += item.rotSpeed[1] * delta;
        mesh.rotation.z += item.rotSpeed[2] * delta;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {debris.map((item, idx) => (
        <group
          key={idx}
          ref={(el) => {
            itemsRef.current[idx] = el;
          }}
          position={item.basePos}
          scale={[item.scale, item.scale, item.scale]}
        >
          {item.type === "icosahedron" && (
            <mesh>
              <icosahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color="#0E1226"
                emissive={item.color}
                emissiveIntensity={0.5}
                roughness={0.2}
                metalness={0.8}
                wireframe={item.wireframe}
              />
            </mesh>
          )}

          {item.type === "torus" && (
            <mesh>
              <torusGeometry args={[0.85, 0.2, 16, 32]} />
              <meshStandardMaterial
                color="#0E1226"
                emissive={item.color}
                emissiveIntensity={0.45}
                roughness={0.3}
                metalness={0.7}
              />
            </mesh>
          )}

          {item.type === "sphere" && (
            <mesh>
              <sphereGeometry args={[0.8, 24, 24]} />
              <meshPhysicalMaterial
                color={item.color}
                emissive={item.color}
                emissiveIntensity={0.2}
                roughness={0.15}
                transmission={0.85}
                transparent
                opacity={0.6}
              />
            </mesh>
          )}

          {item.type === "octahedron" && (
            <mesh>
              <octahedronGeometry args={[0.85, 0]} />
              <meshStandardMaterial
                color="#0E1226"
                emissive={item.color}
                emissiveIntensity={0.45}
                roughness={0.2}
                metalness={0.9}
              />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}
