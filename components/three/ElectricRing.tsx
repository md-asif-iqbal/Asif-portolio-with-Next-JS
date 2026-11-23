"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ElectricRingProps {
  radius?: number;
  tubeRadius?: number;
  color?: string; // "#7CF2D4" or "#A98BFF"
  speed?: number; // radians per second
  tilt?: [number, number, number];
  isReducedMotion?: boolean;
  isMobile?: boolean;
  onBallPass?: (angle: number) => void;
}

export default function ElectricRing({
  radius = 2.4,
  tubeRadius = 0.016,
  color = "#7CF2D4",
  speed = 0.8,
  tilt = [0.4, 0.2, -0.3],
  isReducedMotion = false,
  isMobile = false,
  onBallPass,
}: ElectricRingProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ballMeshRef = useRef<THREE.Mesh>(null);
  const haloMeshRef = useRef<THREE.Mesh>(null);
  const sparksRef = useRef<THREE.Points>(null);
  const lightningArcsRef = useRef<THREE.LineSegments>(null);

  const ballAngle = useRef(0);
  const trailAngle = useRef(0);

  // Spark particle system (10 sparks)
  const sparkCount = 10;
  const sparkData = useMemo(() => {
    const pos = new Float32Array(sparkCount * 3);
    const life = new Float32Array(sparkCount);
    const vel = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      life[i] = Math.random();
    }
    return { pos, life, vel };
  }, []);

  // Lightning arcs around the ball (6 segments = 12 vertices)
  const arcVerts = useMemo(() => new Float32Array(12 * 3), []);
  const arcTimer = useRef(0);

  // Custom Shader for the tube ring energy trail
  const ringMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(color) },
        uBallAngle: { value: 0.0 },
        uBaseOpacity: { value: 0.25 },
        uTime: { value: 0.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vPosition;
        void main() {
          vUv = uv;
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uBallAngle;
        uniform float uBaseOpacity;
        uniform float uTime;
        varying vec2 vUv;

        #define PI 3.14159265359

        // Simple high frequency pseudo-random hash
        float hash(float n) {
          return fract(sin(n) * 43758.5453123);
        }

        void main() {
          // uvs.x corresponds to angle along the ring from 0 to 1
          float angle = vUv.x * 2.0 * PI;
          
          // Angular distance behind ball
          float diff = mod(uBallAngle - angle + 2.0 * PI, 2.0 * PI);

          // Energy trail decays exponentially over approx 1.2 radians
          float energy = 0.0;
          if (diff < 1.4) {
            energy = exp(-diff * 2.8);
            // High-frequency noise flicker on energized segment
            float flicker = hash(vUv.x * 60.0 + uTime * 40.0) * 0.35 + 0.65;
            energy *= flicker;
          }

          // Single flat color brightness modulation without color ramp
          float finalOpacity = clamp(uBaseOpacity + energy * 0.75, 0.0, 1.0);
          vec3 finalColor = uColor * (1.0 + energy * 1.5);

          gl_FragColor = vec4(finalColor, finalOpacity);
        }
      `,
      transparent: true,
      depthWrite: false,
    });
  }, [color]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    if (!isReducedMotion) {
      ballAngle.current = (ballAngle.current + speed * delta) % (Math.PI * 2);
      trailAngle.current = ballAngle.current;

      ringMaterial.uniforms.uBallAngle.value = ballAngle.current;
      ringMaterial.uniforms.uTime.value = time;

      // Ball position on the ring
      const bx = Math.cos(ballAngle.current) * radius;
      const bz = Math.sin(ballAngle.current) * radius;
      const by = 0;

      if (ballMeshRef.current) {
        ballMeshRef.current.position.set(bx, by, bz);
      }
      if (haloMeshRef.current) {
        haloMeshRef.current.position.set(bx, by, bz);
      }

      // Check card pass notification
      if (onBallPass) {
        onBallPass(ballAngle.current);
      }

      // Antigravity Sparks: fall upward from ball and fade
      const posArr = sparkData.pos;
      const lifeArr = sparkData.life;
      const velArr = sparkData.vel;

      for (let i = 0; i < sparkCount; i++) {
        lifeArr[i] -= delta * 1.6; // 0.6s lifetime
        if (lifeArr[i] <= 0) {
          lifeArr[i] = 1.0;
          posArr[i * 3] = bx + (Math.random() - 0.5) * 0.08;
          posArr[i * 3 + 1] = by;
          posArr[i * 3 + 2] = bz + (Math.random() - 0.5) * 0.08;
          // Upward velocity
          velArr[i * 3] = (Math.random() - 0.5) * 0.4;
          velArr[i * 3 + 1] = 0.6 + Math.random() * 0.8; // Antigravity rise!
          velArr[i * 3 + 2] = (Math.random() - 0.5) * 0.4;
        } else {
          posArr[i * 3] += velArr[i * 3] * delta;
          posArr[i * 3 + 1] += velArr[i * 3 + 1] * delta;
          posArr[i * 3 + 2] += velArr[i * 3 + 2] * delta;
        }
      }

      if (sparksRef.current) {
        sparksRef.current.geometry.attributes.position.needsUpdate = true;
      }

      // Jagged Lightning Arcs branching from ring near the ball (regenerated at 20fps)
      if (!isMobile) {
        arcTimer.current += delta;
        if (arcTimer.current > 0.05) {
          arcTimer.current = 0;
          for (let i = 0; i < 6; i++) {
            const arcAngle = ballAngle.current - (i * 0.12);
            const rX = Math.cos(arcAngle) * radius;
            const rZ = Math.sin(arcAngle) * radius;

            // Arc start on ring
            arcVerts[i * 6] = rX;
            arcVerts[i * 6 + 1] = 0;
            arcVerts[i * 6 + 2] = rZ;

            // Arc end jagged outward (0.1 to 0.25 units)
            const disp = 0.12 + Math.random() * 0.15;
            arcVerts[i * 6 + 3] = rX + (Math.random() - 0.5) * disp;
            arcVerts[i * 6 + 4] = (Math.random() - 0.5) * disp;
            arcVerts[i * 6 + 5] = rZ + (Math.random() - 0.5) * disp;
          }
          if (lightningArcsRef.current) {
            lightningArcsRef.current.geometry.attributes.position.needsUpdate = true;
          }
        }
      }
    }
  });

  return (
    <group ref={groupRef} rotation={tilt}>
      {/* The Electric Tube Ring */}
      <mesh material={ringMaterial}>
        <torusGeometry args={[radius, tubeRadius, 16, 128]} />
      </mesh>

      {/* The Travelling Ball (Satellite) */}
      <mesh ref={ballMeshRef}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>

      {/* Halo around the Ball */}
      <mesh ref={haloMeshRef}>
        <ringGeometry args={[0.08, 0.14, 24]} />
        <meshBasicMaterial
          color={color}
          side={THREE.DoubleSide}
          transparent
          opacity={0.8}
          depthWrite={false}
        />
      </mesh>

      {/* Sparks Ejected Upward */}
      <points ref={sparksRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[sparkData.pos, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color={color}
          transparent
          opacity={0.8}
          depthWrite={false}
        />
      </points>

      {/* Jagged Lightning Arcs */}
      {!isMobile && (
        <lineSegments ref={lightningArcsRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[arcVerts, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={color}
            transparent
            opacity={0.85}
            depthWrite={false}
          />
        </lineSegments>
      )}
    </group>
  );
}
