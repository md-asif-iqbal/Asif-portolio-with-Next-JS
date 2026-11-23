"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { HERO_RIG } from "@/data/heroRig";

interface HeroCoreProps {
  isReducedMotion?: boolean;
}

export default function HeroCore({ isReducedMotion = false }: HeroCoreProps) {
  const outerBodyRef = useRef<THREE.Mesh>(null);
  const outerEdgesRef = useRef<THREE.LineSegments>(null);
  const innerOctaRef = useRef<THREE.Mesh>(null);
  const outerShellRef = useRef<THREE.Mesh>(null);

  // Outer faceted icosahedron body (radius 0.95, detail 0, flatShading)
  const icosaGeometry = useMemo(() => {
    return new THREE.IcosahedronGeometry(HERO_RIG.CORE_RADIUS, 0);
  }, []);

  // Edge lines for icosahedron
  const icosaEdges = useMemo(() => {
    return new THREE.EdgesGeometry(icosaGeometry);
  }, [icosaGeometry]);

  // Outer violet shell (radius 1.18, detail 0 ONLY, sparse 20 faces)
  const shellGeometry = useMemo(() => {
    return new THREE.IcosahedronGeometry(HERO_RIG.SHELL_RADIUS, 0);
  }, []);

  useFrame((state, delta) => {
    if (isReducedMotion) return;
    const time = state.clock.getElapsedTime();

    // Rotate main icosahedron slowly
    if (outerBodyRef.current && outerEdgesRef.current) {
      outerBodyRef.current.rotation.x += delta * 0.15;
      outerBodyRef.current.rotation.y += delta * 0.22;
      outerEdgesRef.current.rotation.copy(outerBodyRef.current.rotation);
    }

    // Inner emissive core counter-rotates and pulses scale 1.0 to 1.06 every 3s
    if (innerOctaRef.current) {
      innerOctaRef.current.rotation.x -= delta * 0.35;
      innerOctaRef.current.rotation.y -= delta * 0.42;

      // Pulse: period 3s
      const pulse = 1.0 + Math.sin((time * Math.PI * 2) / 3) * 0.03 + 0.03;
      innerOctaRef.current.scale.set(pulse, pulse, pulse);
    }

    // Outer violet shell counter-rotates slowly
    if (outerShellRef.current) {
      outerShellRef.current.rotation.x -= delta * 0.08;
      outerShellRef.current.rotation.y -= delta * 0.12;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* 0. Sparse Violet Wireframe Shell (Detail 0 ONLY, Opacity 0.28, renderOrder 0, depthWrite false) */}
      <mesh
        ref={outerShellRef}
        geometry={shellGeometry}
        renderOrder={HERO_RIG.RENDER_ORDER.SHELL}
      >
        <meshBasicMaterial
          color="#A98BFF"
          wireframe
          transparent
          opacity={0.28}
          depthWrite={false}
        />
      </mesh>

      {/* 1. Main Faceted Icosahedron (Radius 0.95, #0E1226, flatShading, renderOrder 1) */}
      <mesh
        ref={outerBodyRef}
        geometry={icosaGeometry}
        renderOrder={HERO_RIG.RENDER_ORDER.CORE}
      >
        <meshStandardMaterial
          color="#0E1226"
          flatShading
          metalness={0.25}
          roughness={0.5}
          depthWrite={true}
        />
      </mesh>

      {/* Thin Mint Edges on the Icosahedron (renderOrder 1) */}
      <lineSegments
        ref={outerEdgesRef}
        geometry={icosaEdges}
        renderOrder={HERO_RIG.RENDER_ORDER.CORE}
      >
        <lineBasicMaterial
          color="#7CF2D4"
          transparent
          opacity={0.9}
          depthWrite={true}
        />
      </lineSegments>

      {/* 2. Inner Emissive Core (Octahedron Radius 0.42) + Center Point Light */}
      <mesh
        ref={innerOctaRef}
        renderOrder={HERO_RIG.RENDER_ORDER.CORE}
      >
        <octahedronGeometry args={[HERO_RIG.INNER_CORE_RADIUS, 0]} />
        <meshStandardMaterial
          color="#07080F"
          emissive="#7CF2D4"
          emissiveIntensity={2.2}
          roughness={0.1}
          metalness={0.9}
          depthWrite={true}
        />
      </mesh>

      {/* Central Mint Point Light to illuminate facets */}
      <pointLight
        position={[0, 0, 0]}
        color="#7CF2D4"
        intensity={2.2}
        distance={7}
      />
    </group>
  );
}
