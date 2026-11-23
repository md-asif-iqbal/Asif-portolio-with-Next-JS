"use client";

import React, { useRef, useMemo } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

interface ReliefPortraitProps {
  accent: string;
  pointer: { x: number; y: number };
  isReducedMotion?: boolean;
  density?: number;
}

export default function ReliefPortrait({
  accent,
  pointer,
  isReducedMotion = false,
  density = 256,
}: ReliefPortraitProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  // Load color map and depth displacement map
  const colorTexture = useLoader(THREE.TextureLoader, "/profile-cutout.webp");
  const depthTexture = useLoader(THREE.TextureLoader, "/profile-depth.webp");

  useMemo(() => {
    if (colorTexture) {
      colorTexture.colorSpace = THREE.SRGBColorSpace;
      colorTexture.generateMipmaps = true;
    }
    if (depthTexture) {
      depthTexture.generateMipmaps = true;
    }
  }, [colorTexture, depthTexture]);

  useFrame((state, delta) => {
    if (!groupRef.current || isReducedMotion) return;
    const time = state.clock.getElapsedTime();

    // Pointer-driven parallax tilt (limited yaw and pitch)
    const targetRotY = pointer.x * 0.45;
    const targetRotX = -pointer.y * 0.25;

    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * Math.min(1, delta * 6);
    groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * Math.min(1, delta * 6);

    // Levitating sine float
    groupRef.current.position.y = Math.sin(time * 1.5) * 0.08;
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Subdivided 3D Depth Relief Mesh */}
      <mesh ref={meshRef} position={[0, 0.4, 0]}>
        <planeGeometry args={[2.0, 2.5, density, density]} />
        <meshStandardMaterial
          map={colorTexture}
          displacementMap={depthTexture}
          displacementScale={0.35}
          roughness={0.4}
          metalness={0.1}
          transparent
          alphaTest={0.05}
        />
      </mesh>

      {/* Floating Solid Pedestal (Short cylinder in About accent) */}
      <mesh position={[0, -0.95, 0]}>
        <cylinderGeometry args={[0.9, 0.95, 0.15, 32]} />
        <meshStandardMaterial color={accent} roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Thin Accent Ring beneath pedestal */}
      <mesh position={[0, -1.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.05, 0.02, 16, 64]} />
        <meshBasicMaterial color={accent} />
      </mesh>

      {/* Ground shadow beneath pedestal */}
      <mesh position={[0, -1.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.1, 32]} />
        <meshBasicMaterial color="#050B12" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}
