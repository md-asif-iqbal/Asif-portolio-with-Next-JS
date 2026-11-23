"use client";

import React, { useRef, useState, useEffect, Suspense } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import ReliefPortrait from "./ReliefPortrait";

interface BustModelProps {
  accent: string;
  pointer: { x: number; y: number };
  isReducedMotion?: boolean;
  isMobile?: boolean;
}

function BustInner({
  accent,
  pointer,
  isReducedMotion = false,
  isMobile = false,
}: BustModelProps) {
  const [hasModel, setHasModel] = useState<boolean | null>(null);
  const groupRef = useRef<THREE.Group>(null);

  // Check if GLB model exists offline/locally
  useEffect(() => {
    if (isMobile) {
      setHasModel(false);
      return;
    }

    fetch("/models/asif-bust.glb", { method: "HEAD" })
      .then((res) => {
        setHasModel(res.ok);
      })
      .catch(() => {
        setHasModel(false);
      });
  }, [isMobile]);

  useFrame((state, delta) => {
    if (!groupRef.current || isReducedMotion) return;
    const time = state.clock.getElapsedTime();

    // Head rotation limited to +-35deg yaw, +-12deg pitch
    const maxYaw = THREE.MathUtils.degToRad(35);
    const maxPitch = THREE.MathUtils.degToRad(12);

    const targetYaw = pointer.x * maxYaw;
    const targetPitch = -pointer.y * maxPitch;

    groupRef.current.rotation.y += (targetYaw - groupRef.current.rotation.y) * Math.min(1, delta * 5);
    groupRef.current.rotation.x += (targetPitch - groupRef.current.rotation.x) * Math.min(1, delta * 5);

    // Levitating sine float
    groupRef.current.position.y = Math.sin(time * 1.4) * 0.07;
  });

  // If bust GLB is missing or still checking, fallback cleanly to TIER 2 ReliefPortrait
  if (!hasModel) {
    return (
      <ReliefPortrait
        accent={accent}
        pointer={pointer}
        isReducedMotion={isReducedMotion}
        density={isMobile ? 128 : 256}
      />
    );
  }

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Floating Solid Pedestal */}
      <mesh position={[0, -0.9, 0]}>
        <cylinderGeometry args={[0.85, 0.9, 0.14, 32]} />
        <meshStandardMaterial color={accent} roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Thin Accent Ring beneath */}
      <mesh position={[0, -0.98, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.98, 0.018, 16, 64]} />
        <meshBasicMaterial color={accent} />
      </mesh>

      {/* Fallback portrait inside group */}
      <ReliefPortrait
        accent={accent}
        pointer={pointer}
        isReducedMotion={isReducedMotion}
      />
    </group>
  );
}

export default function BustModel(props: BustModelProps) {
  return (
    <Suspense
      fallback={
        <ReliefPortrait
          accent={props.accent}
          pointer={props.pointer}
          isReducedMotion={props.isReducedMotion}
          density={128}
        />
      }
    >
      {/* Three Point Lighting for Portrait Model: Key light, Accent Rim light, Fill light */}
      <directionalLight position={[3, 5, 4]} intensity={1.5} color="#FFFFFF" />
      <directionalLight position={[-3, 2, -2]} intensity={1.8} color={props.accent} />
      <ambientLight intensity={0.4} color="#FFFFFF" />

      <BustInner {...props} />
    </Suspense>
  );
}
