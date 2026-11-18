"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Float, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import { RESUME_DATA } from "@/data/resume";

interface HeroCoreOrbProps {
  isReducedMotion?: boolean;
  pointer: { x: number; y: number };
  isMobile?: boolean;
}

export default function HeroCoreOrb({
  isReducedMotion = false,
  pointer,
  isMobile = false,
}: HeroCoreOrbProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const chipsOrbitRef = useRef<THREE.Group>(null);

  const chips = RESUME_DATA.heroChips;

  // On desktop, the 3D ZONE is strictly on the RIGHT (x = 3.8).
  // On mobile, centered and scaled down.
  const positionX = isMobile ? 0 : 3.8;
  const positionY = isMobile ? -3 : 0.2;
  const baseScale = isMobile ? 0.7 : 1;

  // Orbit radius restricted so it never spills into the left reading zone
  const orbitRadius = isMobile ? 2.6 : 3.1;

  const chipOrbits = useMemo(() => {
    return chips.map((chip, idx) => {
      const angle = (idx / chips.length) * Math.PI * 2;
      return {
        ...chip,
        initialAngle: angle,
        yOffset: Math.sin(idx * 1.6) * 0.5,
      };
    });
  }, [chips]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Gentle floating within the 3D zone
      const targetX = positionX + (pointer.x * 0.4);
      const targetY = positionY + (pointer.y * 0.4);
      groupRef.current.position.x += (targetX - groupRef.current.position.x) * 0.05;
      groupRef.current.position.y += (targetY - groupRef.current.position.y) * 0.05;
    }

    if (!isReducedMotion) {
      if (coreRef.current) {
        coreRef.current.rotation.y += delta * 0.25;
        coreRef.current.rotation.x += delta * 0.15;
      }

      if (ring1Ref.current) {
        ring1Ref.current.rotation.z += delta * 0.22;
        ring1Ref.current.rotation.x = 0.75 + Math.sin(t * 0.4) * 0.08;
      }

      if (ring2Ref.current) {
        ring2Ref.current.rotation.z -= delta * 0.18;
        ring2Ref.current.rotation.y = -0.55 + Math.cos(t * 0.35) * 0.08;
      }

      if (chipsOrbitRef.current) {
        chipsOrbitRef.current.rotation.y += delta * 0.3;
      }
    }
  });

  return (
    <group ref={groupRef} position={[positionX, positionY, 0]} scale={[baseScale, baseScale, baseScale]}>
      {/* Central Glass Icosahedron with Wireframe Shell & Inner Emissive Core */}
      <Float speed={isReducedMotion ? 0 : 1.8} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.2, 0]} />
          {/* Glass Transmission Material */}
          <MeshTransmissionMaterial
            backside
            samples={6}
            thickness={0.6}
            roughness={0.12}
            clearcoat={0.8}
            clearcoatRoughness={0.1}
            transmission={0.92}
            ior={1.45}
            chromaticAberration={0.05}
            anisotropy={0.1}
            distortion={0.1}
            distortionScale={0.2}
            temporalDistortion={0.1}
            attenuationDistance={0.5}
            attenuationColor="#7CF2D4"
            color="#0E1226"
          />

          {/* Inner Emissive Core */}
          <mesh scale={[0.55, 0.55, 0.55]}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#7CF2D4"
              emissive="#7CF2D4"
              emissiveIntensity={1.2}
              wireframe={false}
            />
          </mesh>

          {/* Thin Wireframe Shell */}
          <mesh scale={[1.06, 1.06, 1.06]}>
            <icosahedronGeometry args={[1.2, 0]} />
            <meshBasicMaterial
              color="#A98BFF"
              wireframe
              transparent
              opacity={0.4}
            />
          </mesh>
        </mesh>
      </Float>

      {/* Orbiting Ring 1 (Tilted dashed-style ring) */}
      <group ref={ring1Ref} rotation={[0.75, 0, 0.25]}>
        <mesh>
          <torusGeometry args={[2.3, 0.02, 16, 64]} />
          <meshStandardMaterial
            color="#7CF2D4"
            emissive="#7CF2D4"
            emissiveIntensity={0.7}
            roughness={0.3}
          />
        </mesh>
      </group>

      {/* Orbiting Ring 2 (Counter-tilted ring) */}
      <group ref={ring2Ref} rotation={[-0.65, 0.35, 0]}>
        <mesh>
          <torusGeometry args={[2.7, 0.018, 16, 64]} />
          <meshStandardMaterial
            color="#A98BFF"
            emissive="#A98BFF"
            emissiveIntensity={0.65}
            roughness={0.3}
          />
        </mesh>
      </group>

      {/* 3D Orbiting Tech-Stack Plates */}
      <group ref={chipsOrbitRef}>
        {chipOrbits.map((chip, idx) => {
          const x = Math.cos(chip.initialAngle) * orbitRadius;
          const z = Math.sin(chip.initialAngle) * orbitRadius;
          const y = chip.yOffset;

          return (
            <group key={idx} position={[x, y, z]}>
              {/* Plate Body */}
              <mesh>
                <boxGeometry args={[1.1, 0.38, 0.06]} />
                <meshStandardMaterial
                  color="#0E1226"
                  emissive={chip.color}
                  emissiveIntensity={0.2}
                  roughness={0.25}
                  metalness={0.7}
                />
              </mesh>

              {/* Edge outline */}
              <lineSegments>
                <edgesGeometry args={[new THREE.BoxGeometry(1.12, 0.4, 0.07)]} />
                <lineBasicMaterial color={chip.color} linewidth={1.5} />
              </lineSegments>

              {/* Solid Text Label */}
              <Text
                position={[0, 0, 0.05]}
                fontSize={0.15}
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
