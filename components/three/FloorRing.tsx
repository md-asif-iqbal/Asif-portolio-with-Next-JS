"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { HERO_RIG } from "@/data/heroRig";

interface FloorRingProps {
  floatProgress?: number; // 0 to 1
}

export default function FloorRing({ floatProgress = 0 }: FloorRingProps) {
  const ringRef = useRef<THREE.LineSegments>(null);

  // Outline of circle radius 2.0 (no filled shape)
  const lineGeometry = useMemo(() => {
    const circle = new THREE.CircleGeometry(HERO_RIG.FLOOR_RING_RADIUS, 64);
    const edges = new THREE.EdgesGeometry(circle);
    circle.dispose();
    return edges;
  }, []);

  useFrame(() => {
    if (!ringRef.current) return;
    // Shrinks slightly (scale 0.92 to 1.0) as the rig floats up
    const s = 1.0 - floatProgress * 0.08;
    ringRef.current.scale.set(s, s, s);
  });

  return (
    <group position={[0, -2.8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <lineSegments ref={ringRef} geometry={lineGeometry}>
        <lineBasicMaterial
          color="#7CF2D4"
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}
