"use client";

import React, { useRef } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import CircuitBackground from "./CircuitBackground";
import HeroRig from "./HeroRig";
import BustModel from "./BustModel";
import FloatingDebris from "./FloatingDebris";
import CameraController from "./CameraController";
import PostEffects from "./PostEffects";
import { TechCardData } from "@/data/techCards";

interface SceneProps {
  isMobile: boolean;
  isReducedMotion: boolean;
  pointer: { x: number; y: number };
  scrollProgress: number;
  onSelectCard: (card: TechCardData) => void;
}

export default function Scene({
  isMobile,
  isReducedMotion,
  pointer,
  scrollProgress,
  onSelectCard,
}: SceneProps) {
  const { scene } = useThree();

  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const pointLightRef = useRef<THREE.PointLight>(null);

  // Fixed Global Scene Setup: Background and Fog are always #07080F
  React.useEffect(() => {
    scene.background = new THREE.Color("#07080F");
    scene.fog = new THREE.FogExp2("#07080F", 0.022);
  }, [scene]);

  const debrisCount = isMobile ? 6 : 12;

  // Mount/unmount heavy scene parts based on scroll position (active within 1 viewport)
  const isHeroActive = scrollProgress < 0.25;
  const isAboutActive = scrollProgress >= 0.12 && scrollProgress < 0.38;

  return (
    <>
      {/* Lighting setup - Flat Mint + Violet Accents + White Fill */}
      <ambientLight intensity={0.65} color="#FFFFFF" />
      <directionalLight
        ref={dirLightRef}
        position={[6, 10, 7]}
        intensity={1.2}
        color="#7CF2D4"
      />
      <pointLight
        ref={pointLightRef}
        position={[-6, -4, 4]}
        intensity={0.7}
        color="#A98BFF"
      />

      {/* Camera Glide & Parallax Controller */}
      <CameraController
        pointer={pointer}
        scrollProgress={scrollProgress}
        isReducedMotion={isReducedMotion}
        isMobile={isMobile}
      />

      {/* Living Circuit Grid Background (PCB traces, travelling pulses, rising light streaks) */}
      <CircuitBackground pointer={pointer} isReducedMotion={isReducedMotion} />

      {/* Hero 3D Zone: Faceted Icosahedron Core, Electric Rings, 6 Tech Cards */}
      {isHeroActive && (
        <HeroRig
          pointer={pointer}
          onSelectCard={onSelectCard}
          isReducedMotion={isReducedMotion}
          isMobile={isMobile}
        />
      )}

      {/* About 3D Zone: Tier 1 GLB Bust with Tier 2 ReliefPortrait Fallback */}
      {isAboutActive && (
        <group position={[isMobile ? 0 : -3.6, -14, 0]}>
          <BustModel
            accent="#FFD166"
            pointer={pointer}
            isReducedMotion={isReducedMotion}
            isMobile={isMobile}
          />
        </group>
      )}

      {/* Floating Weightless Antigravity Debris with Pointer Repulsion */}
      <FloatingDebris
        count={debrisCount}
        isReducedMotion={isReducedMotion}
        pointer={pointer}
        scrollProgress={scrollProgress}
        accent="#7CF2D4"
      />

      {/* Post-processing (Bloom + Vignette, desktop only) */}
      <PostEffects enabled={!isMobile && !isReducedMotion} />
    </>
  );
}
