"use client";

import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { HERO_RIG } from "@/data/heroRig";

interface CameraControllerProps {
  pointer: { x: number; y: number };
  scrollProgress: number;
  isReducedMotion?: boolean;
  isMobile?: boolean;
}

export default function CameraController({
  scrollProgress,
  isReducedMotion = false,
  isMobile = false,
}: CameraControllerProps) {
  const { camera } = useThree();
  const currentTarget = useRef(new THREE.Vector3(0, isMobile ? 0.6 : 0.8, 0));

  const cfg = isMobile ? HERO_RIG.CAMERA.mobile : HERO_RIG.CAMERA.desktop;

  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = cfg.fov;
      camera.updateProjectionMatrix();
    }
  }, [camera, cfg.fov]);

  useFrame(() => {
    const baseY = cfg.position[1];
    const baseZ = cfg.position[2];

    if (isReducedMotion) {
      camera.position.set(0, baseY - scrollProgress * 12, baseZ);
      camera.lookAt(0, baseY - scrollProgress * 12, 0);
      return;
    }

    const targetX = 0;
    const targetY = baseY - scrollProgress * 14;
    const targetZ = baseZ + Math.sin(scrollProgress * Math.PI) * 1.5;

    camera.position.x += (targetX - camera.position.x) * 0.08;
    camera.position.y += (targetY - camera.position.y) * 0.08;
    camera.position.z += (targetZ - camera.position.z) * 0.08;

    const lookTargetY = baseY - scrollProgress * 14;
    currentTarget.current.y += (lookTargetY - currentTarget.current.y) * 0.08;
    currentTarget.current.x = 0;
    currentTarget.current.z = 0;

    camera.lookAt(currentTarget.current);
  });

  return null;
}
