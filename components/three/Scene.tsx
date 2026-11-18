"use client";

import Starfield from "./Starfield";
import HeroCoreOrb from "./HeroCoreOrb";
import FloatingDebris from "./FloatingDebris";
import CameraController from "./CameraController";
import PostEffects from "./PostEffects";

interface SceneProps {
  isMobile: boolean;
  isReducedMotion: boolean;
  pointer: { x: number; y: number };
  scrollProgress: number;
}

export default function Scene({
  isMobile,
  isReducedMotion,
  pointer,
  scrollProgress,
}: SceneProps) {
  const debrisCount = isMobile ? 6 : 14;

  return (
    <>
      {/* Lighting setup */}
      <ambientLight intensity={0.55} color="#0E1226" />
      <directionalLight position={[6, 10, 7]} intensity={1.1} color="#7CF2D4" />
      <pointLight position={[-5, -4, 4]} intensity={0.7} color="#A98BFF" />
      <pointLight position={[3, 3, 3]} intensity={0.5} color="#FF8A5B" />

      {/* Camera Glide & Parallax Controller */}
      <CameraController
        pointer={pointer}
        scrollProgress={scrollProgress}
        isReducedMotion={isReducedMotion}
      />

      {/* 3-Layer Parallax Starfield with Faint Rays & Perspective Grid Floor */}
      <Starfield isReducedMotion={isReducedMotion} />

      {/* Hero 3D Zone: Refined Glass Icosahedron with Orbit Rings & Tech Chips */}
      <HeroCoreOrb
        isReducedMotion={isReducedMotion}
        pointer={pointer}
        isMobile={isMobile}
      />

      {/* Floating Weightless Antigravity Debris with Pointer Repulsion */}
      <FloatingDebris
        count={debrisCount}
        isReducedMotion={isReducedMotion}
        pointer={pointer}
        scrollProgress={scrollProgress}
      />

      {/* Post-processing (subtle Bloom + Vignette, desktop only) */}
      <PostEffects enabled={!isMobile && !isReducedMotion} />
    </>
  );
}
