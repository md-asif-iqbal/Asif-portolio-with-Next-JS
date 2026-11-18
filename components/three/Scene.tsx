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
  const starCount = isMobile ? 700 : 1800;
  const debrisCount = isMobile ? 7 : 18;

  return (
    <>
      {/* Lighting setup */}
      <ambientLight intensity={0.65} color="#0E1226" />
      <directionalLight position={[6, 12, 8]} intensity={1.2} color="#7CF2D4" />
      <pointLight position={[-6, -6, 5]} intensity={0.8} color="#A98BFF" />
      <pointLight position={[0, 4, 3]} intensity={0.5} color="#FF8A5B" />

      {/* Camera Glide & Parallax Controller */}
      <CameraController
        pointer={pointer}
        scrollProgress={scrollProgress}
        isReducedMotion={isReducedMotion}
      />

      {/* Upward Drifting Additive Starfield */}
      <Starfield count={starCount} isReducedMotion={isReducedMotion} />

      {/* Hero Glowing Core Orb with Orbiting Rings & Tech Chips */}
      <group position={[0, 0.5, 0]}>
        <HeroCoreOrb
          isReducedMotion={isReducedMotion}
          pointer={pointer}
        />
      </group>

      {/* Floating Weightless Antigravity Debris */}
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
