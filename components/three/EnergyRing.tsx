"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CircleCurve3D, HERO_RIG } from "@/data/heroRig";

interface EnergyRingProps {
  curve: CircleCurve3D;
  tubeRadius: number;
  color: string;
  dimColor?: string;
  lapDuration: number; // seconds
  tilt: [number, number, number];
  children?: React.ReactNode;
  isReducedMotion?: boolean;
  isMobile?: boolean;
}

export default function EnergyRing({
  curve,
  tubeRadius,
  color,
  dimColor = "#2B6B5C",
  lapDuration,
  tilt,
  children,
  isReducedMotion = false,
  isMobile = false,
}: EnergyRingProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ballMeshRef = useRef<THREE.Mesh>(null);
  const haloMeshRef = useRef<THREE.Mesh>(null);
  const sparksRef = useRef<THREE.Points>(null);
  const lightningArcsRef = useRef<THREE.LineSegments>(null);

  // Position along curve: [0, 1]
  const tProgress = useRef(0);

  // Upward falling sparks (antigravity effect)
  const sparkCount = isMobile ? 8 : 16;
  const sparkData = useMemo(() => {
    const pos = new Float32Array(sparkCount * 3);
    const life = new Float32Array(sparkCount);
    const vel = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      life[i] = Math.random();
    }
    return { pos, life, vel };
  }, [sparkCount]);

  // Lightning arcs around the ball (6 segments = 12 vertices)
  const arcVerts = useMemo(() => new Float32Array(12 * 3), []);
  const arcTimer = useRef(0);

  // Tube geometry built directly from the exact curve
  const tubeGeometry = useMemo(() => {
    return new THREE.TubeGeometry(curve, 128, tubeRadius, 16, true);
  }, [curve, tubeRadius]);

  // Opaque ShaderMaterial for energy trail with dim base line
  const ringMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uDimColor: { value: new THREE.Color(dimColor) },
        uBrightColor: { value: new THREE.Color(color) },
        uBallT: { value: 0.0 },
        uTime: { value: 0.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uDimColor;
        uniform vec3 uBrightColor;
        uniform float uBallT;
        uniform float uTime;
        varying vec2 vUv;

        float hash(float n) {
          return fract(sin(n) * 43758.5453123);
        }

        void main() {
          // vUv.x runs from 0 to 1 along curve
          float diff = mod(uBallT - vUv.x + 1.0, 1.0);

          // Energy decays exponentially over ~0.2 of curve (approx 1.2s at 9s lap)
          float energy = 0.0;
          if (diff < 0.22) {
            energy = exp(-diff * 14.0);
            float flicker = hash(vUv.x * 80.0 + uTime * 35.0) * 0.3 + 0.7;
            energy *= flicker;
          }

          // Solid opaque color: mix from dim flat tone to bright electric accent
          vec3 finalColor = mix(uDimColor, uBrightColor * 1.6, clamp(energy, 0.0, 1.0));

          gl_FragColor = vec4(finalColor, 1.0);
        }
      `,
      transparent: false,
      depthTest: true,
      depthWrite: true,
      toneMapped: false,
    });
  }, [color, dimColor]);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (!isReducedMotion) {
      // Advance t along curve
      const speed = 1.0 / lapDuration;
      tProgress.current = (tProgress.current + speed * delta) % 1.0;
      if (tProgress.current < 0) tProgress.current += 1.0;

      ringMaterial.uniforms.uBallT.value = tProgress.current;
      ringMaterial.uniforms.uTime.value = time;

      // Ball position strictly from curve.getPointAt in local space!
      const ballPos = curve.getPointAt(tProgress.current);

      if (ballMeshRef.current) {
        ballMeshRef.current.position.copy(ballPos);
      }
      if (haloMeshRef.current) {
        haloMeshRef.current.position.copy(ballPos);
      }

      // Dev Assertion: Measure distance between ball and curve point (< 0.002)
      if (process.env.NODE_ENV !== "production") {
        const testPoint = curve.getPointAt(tProgress.current);
        const dist = ballPos.distanceTo(testPoint);
        if (dist > 0.002) {
          console.error(`[Dev Assertion Failed] Ball drifted from curve: distance = ${dist}`);
        }
      }

      // Sparks ejected upward (antigravity)
      const posArr = sparkData.pos;
      const lifeArr = sparkData.life;
      const velArr = sparkData.vel;

      for (let i = 0; i < sparkCount; i++) {
        lifeArr[i] -= delta * 1.6; // 0.6s life
        if (lifeArr[i] <= 0) {
          lifeArr[i] = 1.0;
          posArr[i * 3] = ballPos.x + (Math.random() - 0.5) * 0.04;
          posArr[i * 3 + 1] = ballPos.y + (Math.random() - 0.5) * 0.04;
          posArr[i * 3 + 2] = ballPos.z;
          velArr[i * 3] = (Math.random() - 0.5) * 0.3;
          velArr[i * 3 + 1] = 0.5 + Math.random() * 0.6; // Upward antigravity!
          velArr[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
        } else {
          posArr[i * 3] += velArr[i * 3] * delta;
          posArr[i * 3 + 1] += velArr[i * 3 + 1] * delta;
          posArr[i * 3 + 2] += velArr[i * 3 + 2] * delta;
        }
      }

      if (sparksRef.current) {
        sparksRef.current.geometry.attributes.position.needsUpdate = true;
      }

      // Lightning arcs branching 0.1 to 0.25 units near the ball (20 fps)
      if (!isMobile) {
        arcTimer.current += delta;
        if (arcTimer.current > 0.05) {
          arcTimer.current = 0;
          for (let i = 0; i < 6; i++) {
            const arcT = (tProgress.current - (i * 0.02) + 1.0) % 1.0;
            const pt = curve.getPointAt(arcT);

            arcVerts[i * 6] = pt.x;
            arcVerts[i * 6 + 1] = pt.y;
            arcVerts[i * 6 + 2] = pt.z;

            // Jitter out
            const jitterAmp = 0.06;
            arcVerts[i * 6 + 3] = pt.x + (Math.random() - 0.5) * jitterAmp;
            arcVerts[i * 6 + 4] = pt.y + (Math.random() - 0.5) * jitterAmp + 0.02;
            arcVerts[i * 6 + 5] = pt.z + (Math.random() - 0.5) * jitterAmp;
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
      {/* 1. Opaque Tilted Tube Geometry built from the shared curve (renderOrder 2) */}
      <mesh
        geometry={tubeGeometry}
        material={ringMaterial}
        renderOrder={HERO_RIG.RENDER_ORDER.RINGS}
      />

      {/* 2. Travelling Ball (Satellite) on curve (renderOrder 5) */}
      <mesh
        ref={ballMeshRef}
        renderOrder={HERO_RIG.RENDER_ORDER.BALLS_SPARKS}
      >
        <sphereGeometry args={[HERO_RIG.BALL_RADIUS, 16, 16]} />
        <meshBasicMaterial color="#FFFFFF" depthTest={true} />
      </mesh>

      {/* 3. Halo around the Ball (renderOrder 5) */}
      <mesh
        ref={haloMeshRef}
        renderOrder={HERO_RIG.RENDER_ORDER.BALLS_SPARKS}
      >
        <ringGeometry args={[HERO_RIG.BALL_RADIUS * 1.1, HERO_RIG.BALL_RADIUS * 1.6, 24]} />
        <meshBasicMaterial
          color={color}
          side={THREE.DoubleSide}
          depthTest={true}
          depthWrite={false}
        />
      </mesh>

      {/* 4. Upward-Falling Sparks (renderOrder 5) */}
      <points
        ref={sparksRef}
        renderOrder={HERO_RIG.RENDER_ORDER.BALLS_SPARKS}
      >
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[sparkData.pos, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          color={color}
          depthTest={true}
          depthWrite={false}
        />
      </points>

      {/* 5. Jagged Lightning Arcs (renderOrder 6) */}
      {!isMobile && (
        <lineSegments
          ref={lightningArcsRef}
          renderOrder={HERO_RIG.RENDER_ORDER.ELECTRIC_ARCS}
        >
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[arcVerts, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={color}
            depthTest={true}
            depthWrite={false}
          />
        </lineSegments>
      )}

      {/* 6. Children (e.g. Tech Cards on RING_A) share this exact tilted group */}
      {children}
    </group>
  );
}
