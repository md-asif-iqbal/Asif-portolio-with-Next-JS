"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { TechCardData, TechSide } from "@/data/techCards";
import { HERO_RIG } from "@/data/heroRig";

interface TechCardProps {
  card: TechCardData;
  isFlipped: boolean;
  isHovered: boolean;
  isOtherHovered: boolean;
  depthScale: number; // 0.8 (back) to 1.0 (front)
  isBackHalf: boolean; // true if card is on the back half of the orbit
  onHover: (hovered: boolean) => void;
  onSelect: () => void;
  isReducedMotion?: boolean;
  isMobile?: boolean;
}

// Draw crisp, high-contrast face on 1024x640 canvas (NO text smaller than 48px)
function drawFaceCanvas(side: TechSide): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const accentColor = side.accent || "#7CF2D4";

  // 1. Solid #0E1226 elevated surface background
  ctx.fillStyle = "#0E1226";
  ctx.fillRect(0, 0, 1024, 640);

  // 2. 16px solid accent top strip
  ctx.fillStyle = accentColor;
  ctx.fillRect(0, 0, 1024, 16);

  // 3. Crisp luminous outer border (14px width -> ~2px rendered on screen)
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 1010, 626);

  // 4. Logo glyph / monogram badge at top-left (130x100px)
  const boxX = 52;
  const boxY = 44;
  const boxW = 140;
  const boxH = 96;
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(boxX, boxY, boxW, boxH, 18);
  } else {
    ctx.rect(boxX, boxY, boxW, boxH);
  }
  ctx.fill();
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 5;
  ctx.stroke();

  // Monogram tag text inside badge
  ctx.font = "bold 56px 'Space Grotesk', -apple-system, sans-serif";
  ctx.fillStyle = accentColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(side.tag, boxX + boxW / 2, boxY + boxH / 2);

  // 5. Category pill badge at top-right
  const pillW = 200;
  const pillH = 72;
  const pillX = 1024 - 52 - pillW;
  const pillY = 56;
  ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") {
    ctx.roundRect(pillX, pillY, pillW, pillH, 16);
  } else {
    ctx.rect(pillX, pillY, pillW, pillH);
  }
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.font = "bold 32px 'Space Grotesk', monospace";
  ctx.fillStyle = "#7CF2D4";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("TECH // 3D", pillX + pillW / 2, pillY + pillH / 2);

  // Reset text alignment for content
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  // 6. Tech name: Space Grotesk bold, 136px, colour #F4F6FF (Huge & razor-sharp!)
  ctx.font = "bold 136px 'Space Grotesk', -apple-system, sans-serif";
  ctx.fillStyle = "#F4F6FF";
  ctx.fillText(side.name, 52, 335);

  // 7. Role line: Inter bold, 64px, colour #D5DAEA (High-contrast, crystal clear!)
  ctx.font = "bold 64px 'Inter', -apple-system, sans-serif";
  ctx.fillStyle = "#D5DAEA";
  ctx.fillText(side.role, 52, 455);

  // 8. Accent bottom highlight bar
  ctx.fillStyle = accentColor;
  ctx.fillRect(52, 525, 220, 12);

  return canvas;
}

export default function TechCard({
  card,
  isFlipped,
  isHovered,
  isOtherHovered,
  depthScale,
  isBackHalf,
  onHover,
  onSelect,
  isReducedMotion = false,
  isMobile = false,
}: TechCardProps) {
  const meshRef = useRef<THREE.Group>(null);

  const frontMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const backMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const bodyMatRef = useRef<THREE.MeshStandardMaterial>(null);

  // Electric arc border crawl on hover
  const electricArcRef = useRef<THREE.LineSegments>(null);
  const arcTimer = useRef(0);
  const arcPoints = useMemo(() => new Float32Array(24), []);

  // Initialize Canvas Textures immediately with useMemo so frame 0 renders faces crisp
  const frontTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const fCanvas = drawFaceCanvas(card.front);
    const fTex = new THREE.CanvasTexture(fCanvas);
    fTex.anisotropy = 8;
    fTex.generateMipmaps = true;
    fTex.minFilter = THREE.LinearMipmapLinearFilter;
    fTex.magFilter = THREE.LinearFilter;
    fTex.colorSpace = THREE.SRGBColorSpace;
    fTex.needsUpdate = true;
    return fTex;
  }, [card]);

  const backTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const bCanvas = drawFaceCanvas(card.back);
    const bTex = new THREE.CanvasTexture(bCanvas);
    bTex.anisotropy = 8;
    bTex.generateMipmaps = true;
    bTex.minFilter = THREE.LinearMipmapLinearFilter;
    bTex.magFilter = THREE.LinearFilter;
    bTex.colorSpace = THREE.SRGBColorSpace;
    bTex.needsUpdate = true;
    return bTex;
  }, [card]);

  useEffect(() => {
    return () => {
      frontTexture?.dispose();
      backTexture?.dispose();
    };
  }, [frontTexture, backTexture]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    // Flip rotation: 0 (front) to Math.PI (back)
    const targetRotY = isFlipped ? Math.PI : 0;
    meshRef.current.rotation.y += (targetRotY - meshRef.current.rotation.y) * Math.min(1, delta * 10);

    // Scale: hover 1.25x, other hovered 0.82x, back cards scale to depthScale (0.8)
    const baseS = isHovered ? 1.25 : isOtherHovered ? 0.82 : depthScale;
    meshRef.current.scale.lerp(new THREE.Vector3(baseS, baseS, baseS), Math.min(1, delta * 8));

    // Lift toward camera on hover
    const targetLiftZ = isHovered ? 0.5 : 0;
    meshRef.current.position.z += (targetLiftZ - meshRef.current.position.z) * Math.min(1, delta * 8);

    // Darken back-half cards (65% on mobile for high front-card contrast, 70% on desktop)
    const backDim = isMobile ? 0.65 : 0.7;
    const targetBrightness = isHovered ? 1.0 : isBackHalf ? backDim : 1.0;
    const bodyColor = new THREE.Color("#0E1226").multiplyScalar(targetBrightness);
    const faceColor = new THREE.Color(1, 1, 1).multiplyScalar(targetBrightness);

    if (bodyMatRef.current) {
      bodyMatRef.current.color.copy(bodyColor);
    }
    if (frontMatRef.current) {
      frontMatRef.current.color.copy(faceColor);
    }
    if (backMatRef.current) {
      backMatRef.current.color.copy(faceColor);
    }

    // Electric arc crawl around card border on hover
    if (isHovered && electricArcRef.current && !isReducedMotion) {
      arcTimer.current += delta * 4;
      const w = HERO_RIG.CARD_SIZE[0] / 2;
      const h = HERO_RIG.CARD_SIZE[1] / 2;

      for (let i = 0; i < 4; i++) {
        const t = (arcTimer.current + i * 0.25) % 1;
        let px = 0;
        let py = 0;

        if (t < 0.25) {
          px = -w + (t / 0.25) * (w * 2);
          py = h;
        } else if (t < 0.5) {
          px = w;
          py = h - ((t - 0.25) / 0.25) * (h * 2);
        } else if (t < 0.75) {
          px = w - ((t - 0.5) / 0.25) * (w * 2);
          py = -h;
        } else {
          px = -w;
          py = -h + ((t - 0.75) / 0.25) * (h * 2);
        }

        const jitter = (Math.random() - 0.5) * 0.035;
        arcPoints[i * 6] = px + jitter;
        arcPoints[i * 6 + 1] = py + jitter;
        arcPoints[i * 6 + 2] = 0.035;

        arcPoints[i * 6 + 3] = px - jitter * 2;
        arcPoints[i * 6 + 4] = py - jitter * 2;
        arcPoints[i * 6 + 5] = 0.035;
      }

      electricArcRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  const plateWidth = HERO_RIG.CARD_SIZE[0] - 0.02;
  const plateHeight = HERO_RIG.CARD_SIZE[1] - 0.02;

  return (
    <group
      ref={meshRef}
      renderOrder={HERO_RIG.RENDER_ORDER.CARDS}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(true);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        onHover(false);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* 1. Solid OPAQUE Rounded Box (transparent: false, opacity: 1, depthWrite: true, renderOrder 3) */}
      <RoundedBox
        args={HERO_RIG.CARD_SIZE}
        radius={0.035}
        smoothness={4}
        renderOrder={HERO_RIG.RENDER_ORDER.CARDS}
      >
        <meshStandardMaterial
          ref={bodyMatRef}
          color="#0E1226"
          roughness={0.25}
          metalness={0.7}
          transparent={false}
          opacity={1.0}
          depthWrite={true}
          depthTest={true}
        />
      </RoundedBox>

      {/* 2. Front Face Plate (renderOrder 3, transparent: false, depthWrite: true) */}
      {frontTexture && (
        <mesh
          position={[0, 0, 0.026]}
          renderOrder={HERO_RIG.RENDER_ORDER.CARDS}
        >
          <planeGeometry args={[plateWidth, plateHeight]} />
          <meshBasicMaterial
            ref={frontMatRef}
            map={frontTexture}
            transparent={false}
            opacity={1.0}
            depthWrite={true}
            depthTest={true}
          />
        </mesh>
      )}

      {/* 3. Back Face Plate (Rotated 180deg around Y so text reads correctly) */}
      {backTexture && (
        <mesh
          position={[0, 0, -0.026]}
          rotation={[0, Math.PI, 0]}
          renderOrder={HERO_RIG.RENDER_ORDER.CARDS}
        >
          <planeGeometry args={[plateWidth, plateHeight]} />
          <meshBasicMaterial
            ref={backMatRef}
            map={backTexture}
            transparent={false}
            opacity={1.0}
            depthWrite={true}
            depthTest={true}
          />
        </mesh>
      )}

      {/* 4. Electric Arc Crawler (Lightning around border on hover, renderOrder 6) */}
      {isHovered && (
        <lineSegments
          ref={electricArcRef}
          renderOrder={HERO_RIG.RENDER_ORDER.ELECTRIC_ARCS}
        >
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[arcPoints, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={card.front.accent || "#7CF2D4"}
            depthTest={true}
            depthWrite={false}
          />
        </lineSegments>
      )}
    </group>
  );
}
