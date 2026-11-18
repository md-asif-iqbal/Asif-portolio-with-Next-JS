"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Float } from "@react-three/drei";
import * as THREE from "three";
import { RESUME_DATA } from "@/data/resume";

interface HeroCoreOrbProps {
  isReducedMotion?: boolean;
  pointer: { x: number; y: number };
}

export default function HeroCoreOrb({ isReducedMotion = false, pointer }: HeroCoreOrbProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const chipsOrbitRef = useRef<THREE.Group>(null);

  const chips = RESUME_DATA.heroChips;

  // Orbit parameters for the 6 chips
  const chipOrbits = useMemo(() => {
    const radius = 3.6;
    return chips.map((chip, idx) => {
      const angle = (idx / chips.length) * Math.PI * 2;
      return {
        ...chip,
        initialAngle: angle,
        radius,
        yOffset: Math.sin(idx * 1.5) * 0.7,
      };
    });
  }, [chips]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Gentle floating and mouse reaction
      const targetX = (pointer.x * 0.8);
      const targetY = (pointer.y * 0.6);
      groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.05;
      groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.05;
    }

    if (!isReducedMotion) {
      if (coreRef.current) {
        coreRef.current.rotation.y += delta * 0.3;
        coreRef.current.rotation.x += delta * 0.15;
        // Subtle breathing pulse
        const scale = 1 + Math.sin(t * 2) * 0.04;
        coreRef.current.scale.set(scale, scale, scale);
      }

      if (ring1Ref.current) {
        ring1Ref.current.rotation.z += delta * 0.25;
        ring1Ref.current.rotation.x = 0.8 + Math.sin(t * 0.5) * 0.1;
      }

      if (ring2Ref.current) {
        ring2Ref.current.rotation.z -= delta * 0.2;
        ring2Ref.current.rotation.y = -0.6 + Math.cos(t * 0.4) * 0.1;
      }

      if (chipsOrbitRef.current) {
        chipsOrbitRef.current.rotation.y += delta * 0.35;
      }
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Central Core Glowing Orb */}
      <Float speed={isReducedMotion ? 0 : 2} rotationIntensity={0.5} floatIntensity={0.8}>
        {/* Core Sphere */}
        <mesh ref={coreRef}>
          <sphereGeometry args={[1.35, 32, 32]} />
          <meshStandardMaterial
            color="#0E1226"
            emissive="#7CF2D4"
            emissiveIntensity={0.5}
            roughness={0.2}
            metalness={0.8}
            wireframe={false}
          />

          {/* Inner pulsating core */}
          <mesh>
            <sphereGeometry args={[0.9, 16, 16]} />
            <meshBasicMaterial color="#7CF2D4" wireframe transparent opacity={0.6} />
          </mesh>
        </mesh>

        {/* Core outer glow sphere */}
        <mesh scale={[1.6, 1.6, 1.6]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial
            color="#A98BFF"
            emissive="#A98BFF"
            emissiveIntensity={0.3}
            transparent
            opacity={0.15}
            roughness={0.1}
            wireframe
          />
        </mesh>
      </Float>

      {/* Orbiting Ring 1 (Tilted dashed ring) */}
      <group ref={ring1Ref} rotation={[0.8, 0, 0.3]}>
        <mesh>
          <torusGeometry args={[2.7, 0.03, 16, 64]} />
          <meshStandardMaterial
            color="#7CF2D4"
            emissive="#7CF2D4"
            emissiveIntensity={0.8}
            roughness={0.3}
          />
        </mesh>
      </group>

      {/* Orbiting Ring 2 (Counter-tilted ring) */}
      <group ref={ring2Ref} rotation={[-0.7, 0.4, 0]}>
        <mesh>
          <torusGeometry args={[3.2, 0.025, 16, 64]} />
          <meshStandardMaterial
            color="#A98BFF"
            emissive="#A98BFF"
            emissiveIntensity={0.7}
            roughness={0.3}
          />
        </mesh>
      </group>

      {/* 3D Orbiting Tech-Stack Chips */}
      <group ref={chipsOrbitRef}>
        {chipOrbits.map((chip, idx) => {
          const x = Math.cos(chip.initialAngle) * chip.radius;
          const z = Math.sin(chip.initialAngle) * chip.radius;
          const y = chip.yOffset;

          return (
            <group key={idx} position={[x, y, z]}>
              {/* Chip plate body */}
              <mesh>
                <boxGeometry args={[1.2, 0.42, 0.08]} />
                <meshStandardMaterial
                  color="#14182C"
                  emissive={chip.color}
                  emissiveIntensity={0.25}
                  roughness={0.2}
                  metalness={0.6}
                />
              </mesh>

              {/* Glowing border outline */}
              <lineSegments>
                <edgesGeometry args={[new THREE.BoxGeometry(1.22, 0.44, 0.09)]} />
                <lineBasicMaterial color={chip.color} linewidth={2} />
              </lineSegments>

              {/* Chip Text Label */}
              <Text
                position={[0, 0, 0.06]}
                fontSize={0.17}
                color="#F4F6FF"
                anchorX="center"
                anchorY="middle"
              >
                {chip.name}
              </Text>
            </group>
          );
        })}
      </group>
    </group>
  );
}
