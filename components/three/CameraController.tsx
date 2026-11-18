"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface CameraControllerProps {
  pointer: { x: number; y: number };
  scrollProgress: number;
  isReducedMotion?: boolean;
}

export default function CameraController({
  pointer,
  scrollProgress,
  isReducedMotion = false,
}: CameraControllerProps) {
  const { camera } = useThree();
  const currentTarget = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(() => {
    if (isReducedMotion) {
      camera.position.set(0, -scrollProgress * 8, 12);
      camera.lookAt(0, -scrollProgress * 8, 0);
      return;
    }

    // Parallax mouse tilt
    const targetX = pointer.x * 1.6;
    const targetY = -scrollProgress * 14 + pointer.y * 1.2;
    const targetZ = 12 + Math.sin(scrollProgress * Math.PI) * 1.5;

    camera.position.x += (targetX - camera.position.x) * 0.06;
    camera.position.y += (targetY - camera.position.y) * 0.06;
    camera.position.z += (targetZ - camera.position.z) * 0.06;

    // Look slightly ahead of camera path
    const lookTargetY = -scrollProgress * 14;
    currentTarget.current.x += (pointer.x * 0.4 - currentTarget.current.x) * 0.06;
    currentTarget.current.y += (lookTargetY - currentTarget.current.y) * 0.06;
    currentTarget.current.z = 0;

    camera.lookAt(currentTarget.current);
  });

  return null;
}
