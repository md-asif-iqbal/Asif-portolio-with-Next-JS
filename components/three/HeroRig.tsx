"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CircleCurve3D, HERO_RIG } from "@/data/heroRig";
import HeroCore from "./HeroCore";
import EnergyRing from "./EnergyRing";
import TechOrbit from "./TechOrbit";
import FloorRing from "./FloorRing";
import { TechCardData } from "@/data/techCards";

interface HeroRigProps {
  pointer: { x: number; y: number };
  onSelectCard: (card: TechCardData) => void;
  isReducedMotion?: boolean;
  isMobile?: boolean;
}

export default function HeroRig({
  pointer,
  onSelectCard,
  isReducedMotion = false,
  isMobile = false,
}: HeroRigProps) {
  const rigGroupRef = useRef<THREE.Group>(null);

  // Curves for RING_A and RING_B created once and shared
  const curveA = useMemo(() => new CircleCurve3D(HERO_RIG.RING_A.radius), []);
  const curveB = useMemo(() => new CircleCurve3D(HERO_RIG.RING_B.radius), []);

  // Float progress tracking for floor ring
  const floatProgressRef = useRef(0);

  // Position: Right-half 3D zone on desktop, centered below text on mobile
  const baseX = isMobile ? 0 : 2.8;
  const baseY = isMobile ? -2.2 : 0.2;
  const rigScale = isMobile ? 0.76 : 0.96;

  useFrame((state, delta) => {
    if (!rigGroupRef.current) return;
    const time = state.clock.getElapsedTime();

    // Slow levitation: floats up and down 0.12 units (sine, 6s period)
    const floatOffset = Math.sin((time * Math.PI * 2) / 6) * 0.12;
    floatProgressRef.current = (floatOffset + 0.12) / 0.24; // 0 (lowest) to 1 (highest)

    // Base position
    const targetY = baseY + floatOffset;
    rigGroupRef.current.position.y += (targetY - rigGroupRef.current.position.y) * 0.1;
    rigGroupRef.current.position.x = baseX;
    rigGroupRef.current.position.z = 0;

    // Pointer parallax: tilts only the HeroRig group by up to +-4deg (0.07 rad)
    if (!isReducedMotion) {
      const maxTilt = (4 * Math.PI) / 180; // 4 degrees
      const targetRotX = -pointer.y * maxTilt;
      const targetRotY = pointer.x * maxTilt;

      rigGroupRef.current.rotation.x += (targetRotX - rigGroupRef.current.rotation.x) * Math.min(1, delta * 4);
      rigGroupRef.current.rotation.y += (targetRotY - rigGroupRef.current.rotation.y) * Math.min(1, delta * 4);
    }
  });

  return (
    <group
      ref={rigGroupRef}
      scale={[rigScale, rigScale, rigScale]}
    >
      {/* 1. Glorious Core (Icosahedron + Emissive Core + Shell) */}
      <HeroCore isReducedMotion={isReducedMotion} />

      {/* 2. RING_A: Mint Electric Ring + 6 Tech Cards as children sharing its tilted space */}
      <EnergyRing
        curve={curveA}
        tubeRadius={HERO_RIG.RING_A.tubeRadius}
        color={HERO_RIG.RING_A.color}
        dimColor={HERO_RIG.RING_A.dimColor}
        lapDuration={HERO_RIG.RING_A.lapDuration}
        tilt={[HERO_RIG.RING_A.tiltX, 0, HERO_RIG.RING_A.tiltZ]}
        isReducedMotion={isReducedMotion}
        isMobile={isMobile}
      >
        {/* 6 Tech Cards on the Mint Track */}
        <TechOrbit
          curve={curveA}
          onSelectCard={onSelectCard}
          isReducedMotion={isReducedMotion}
          isMobile={isMobile}
        />
      </EnergyRing>

      {/* 3. RING_B: Violet Electric Ring (tilted -56deg X, -18deg Z) */}
      <EnergyRing
        curve={curveB}
        tubeRadius={HERO_RIG.RING_B.tubeRadius}
        color={HERO_RIG.RING_B.color}
        dimColor={HERO_RIG.RING_B.dimColor}
        lapDuration={HERO_RIG.RING_B.lapDuration}
        tilt={[HERO_RIG.RING_B.tiltX, 0, HERO_RIG.RING_B.tiltZ]}
        isReducedMotion={isReducedMotion}
        isMobile={isMobile}
      />

      {/* 4. Thin Floor Ring Outline (Radius 2.2, Opacity 0.12, no filled shape) */}
      <FloorRing floatProgress={floatProgressRef.current} />
    </group>
  );
}
