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
  repulsion: THREE.Vector3;
}

export default function FloatingDebris({
  count = 18,
  isReducedMotion = false,
  pointer,
  scrollProgress,
}: FloatingDebrisProps) {
  const groupRef = useRef<THREE.Group>(null);
  const itemsRef = useRef<(THREE.Mesh | THREE.Group | null)[]>([]);

  // Precompute debris objects
  const debris = useMemo<DebrisItem[]>(() => {
    const types: DebrisItem["type"][] = ["icosahedron", "torus", "sphere", "octahedron"];
    const colors = ["#7CF2D4", "#A98BFF", "#FF8A5B", "#F4F6FF"];
    const list: DebrisItem[] = [];

    for (let i = 0; i < count; i++) {
      const type = types[i % types.length];
      const color = colors[i % colors.length];

      // Distribute in 3D space around the camera and content
      const x = (Math.random() - 0.5) * 26;
      const y = (Math.random() - 0.5) * 32;
      const z = -2 - Math.random() * 14;

      list.push({
        type,
        basePos: [x, y, z],
        scale: 0.35 + Math.random() * 0.45,
        color,
        wireframe: i % 2 === 0,
        speedY: 0.2 + Math.random() * 0.4,
        sineSpeed: 0.4 + Math.random() * 0.8,
        sineAmp: 0.3 + Math.random() * 0.5,
        rotSpeed: [
          (Math.random() - 0.5) * 0.6,
          (Math.random() - 0.5) * 0.8,
          (Math.random() - 0.5) * 0.4,
        ],
        repulsion: new THREE.Vector3(0, 0, 0),
      });
    }

    return list;
  }, [count]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    // Mouse pointer in 3D world approximation
    const pointerWorldX = pointer.x * 12;
    const pointerWorldY = pointer.y * 8;

    itemsRef.current.forEach((mesh, index) => {
      if (!mesh) return;
      const item = debris[index];
      if (!item) return;

      if (!isReducedMotion) {
        // Continuous upward drift + sine-wave lateral motion
        const currentY =
          ((item.basePos[1] + time * item.speedY + scrollProgress * 18 + 25) % 50) - 25;
        const currentX =
          item.basePos[0] + Math.sin(time * item.sineSpeed + index) * item.sineAmp;
        const currentZ = item.basePos[2];

        // Anti-gravity push calculation (cursor repulsion)
        const dx = currentX - pointerWorldX;
        const dy = currentY - pointerWorldY;
        const distSq = dx * dx + dy * dy;
        const repelRadius = 4.5;

        if (distSq < repelRadius * repelRadius && distSq > 0.01) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / repelRadius) * 2.2;
          const targetPushX = (dx / dist) * force;
          const targetPushY = (dy / dist) * force;

          item.repulsion.x += (targetPushX - item.repulsion.x) * 0.12;
          item.repulsion.y += (targetPushY - item.repulsion.y) * 0.12;
        } else {
          // Smooth spring relaxation back to rest
          item.repulsion.x *= 0.92;
          item.repulsion.y *= 0.92;
        }

        // Apply positions
        mesh.position.x = currentX + item.repulsion.x;
        mesh.position.y = currentY + item.repulsion.y;
        mesh.position.z = currentZ;

        // Slow rotation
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
                emissiveIntensity={0.6}
                roughness={0.2}
                metalness={0.8}
                wireframe={item.wireframe}
              />
            </mesh>
          )}

          {item.type === "torus" && (
            <mesh>
              <torusGeometry args={[0.9, 0.22, 16, 32]} />
              <meshStandardMaterial
                color="#0E1226"
                emissive={item.color}
                emissiveIntensity={0.5}
                roughness={0.3}
                metalness={0.7}
              />
            </mesh>
          )}

          {item.type === "sphere" && (
            <mesh>
              <sphereGeometry args={[0.85, 24, 24]} />
              <meshPhysicalMaterial
                color={item.color}
                emissive={item.color}
                emissiveIntensity={0.2}
                roughness={0.15}
                metalness={0.1}
                transmission={0.85}
                thickness={0.5}
                transparent
                opacity={0.65}
              />
            </mesh>
          )}

          {item.type === "octahedron" && (
            <mesh>
              <octahedronGeometry args={[0.9, 0]} />
              <meshStandardMaterial
                color="#14182C"
                emissive={item.color}
                emissiveIntensity={0.5}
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
