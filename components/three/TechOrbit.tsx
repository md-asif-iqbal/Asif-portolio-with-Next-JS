"use client";

import React, { useRef, useState, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { TECH_CARDS, TechCardData } from "@/data/techCards";
import { CircleCurve3D, HERO_RIG } from "@/data/heroRig";
import TechCard from "./TechCard";

interface TechOrbitProps {
  curve: CircleCurve3D;
  onSelectCard: (card: TechCardData) => void;
  isReducedMotion?: boolean;
  isMobile?: boolean;
}

export default function TechOrbit({
  curve,
  onSelectCard,
  isReducedMotion = false,
  isMobile = false,
}: TechOrbitProps) {
  const cardGroupRefs = useRef<(THREE.Group | null)[]>([]);

  // Orbit rotation parameter [0, 1] (28s on mobile for lively glide, 40s on desktop)
  const orbitTime = useRef(0);
  const cardLapDuration = isMobile ? 28 : HERO_RIG.CARD_LAP_DURATION;

  // Hover and flip states
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [flippedCardId, setFlippedCardId] = useState<string | null>(null);

  // Auto-flip one card at a time every 3.2s on mobile (3.5s on desktop) in rotation order
  useEffect(() => {
    if (isReducedMotion) return;

    let currentIndex = 0;
    const intervalMs = isMobile ? 3200 : 3500;
    const interval = setInterval(() => {
      // Don't auto-flip if user is currently hovering a card
      if (hoveredCardId) return;

      const activeCard = TECH_CARDS[currentIndex];
      setFlippedCardId(activeCard.id);
      currentIndex = (currentIndex + 1) % TECH_CARDS.length;

      // Revert flip after 2.4s
      setTimeout(() => {
        setFlippedCardId((current) => (current === activeCard.id ? null : current));
      }, 2400);
    }, intervalMs);

    return () => clearInterval(interval);
  }, [hoveredCardId, isReducedMotion, isMobile]);

  // Keyboard accessibility (Escape resets, Enter flips active)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setHoveredCardId(null);
        setFlippedCardId(null);
      } else if (e.key === "Enter" && hoveredCardId) {
        setFlippedCardId((prev) => (prev === hoveredCardId ? null : hoveredCardId));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hoveredCardId]);

  // Precompute inverted ring quaternion for billboarding
  const ringQuatInverted = useMemo(() => {
    const ringEuler = new THREE.Euler(
      HERO_RIG.RING_A.tiltX,
      0,
      HERO_RIG.RING_A.tiltZ,
      "XYZ"
    );
    return new THREE.Quaternion().setFromEuler(ringEuler).invert();
  }, []);

  useFrame((_, delta) => {
    if (!isReducedMotion) {
      orbitTime.current = (orbitTime.current + delta / cardLapDuration) % 1.0;
    }

    // Position each of the 6 cards exactly on the RING_A curve
    TECH_CARDS.forEach((card, index) => {
      const cardGroup = cardGroupRefs.current[index];
      if (!cardGroup) return;

      // Card index spaced exactly 1/6 (60 degrees) apart on the circle
      const t = (orbitTime.current + index / HERO_RIG.CARD_COUNT) % 1.0;

      // Strictly get point from curve in local space (< 0.002 deviation)
      const curvePt = curve.getPointAt(t);
      cardGroup.position.set(curvePt.x, curvePt.y, curvePt.z);

      // Orientation: billboard counteracting ring tilt (+-35deg tangent yaw)
      cardGroup.quaternion.copy(ringQuatInverted);

      const tangent = curve.getTangentAt(t);
      const angle = Math.atan2(tangent.y, tangent.x);
      // Gentle tangent yaw limited to +-35deg (0.6 rad)
      const clampedYaw = Math.max(-0.6, Math.min(0.6, Math.sin(angle) * 0.4));
      cardGroup.rotateY(clampedYaw);
    });
  });

  return (
    <>
      {TECH_CARDS.map((card, idx) => {
        // Calculate front vs back depth in local space
        // y > 0 is back (tilted away), y < 0 is front (tilted toward camera)
        const t = (orbitTime.current + idx / HERO_RIG.CARD_COUNT) % 1.0;
        const pt = curve.getPointAt(t);
        const normZ = (-pt.y + HERO_RIG.RING_A.radius) / (2 * HERO_RIG.RING_A.radius); // 0 (back) to 1 (front)

        // On mobile, front card scales up to 1.18x for maximum legibility!
        const depthScale = isMobile
          ? 0.72 + normZ * 0.46
          : 0.8 + normZ * 0.2;
        const isBackHalf = normZ < 0.45;

        const isHovered = hoveredCardId === card.id;
        const isFlipped = flippedCardId === card.id;
        const isOtherHovered = hoveredCardId !== null && !isHovered;

        return (
          <group
            key={card.id}
            ref={(el) => {
              cardGroupRefs.current[idx] = el;
            }}
            renderOrder={HERO_RIG.RENDER_ORDER.CARDS}
          >
            <TechCard
              card={card}
              isFlipped={isFlipped}
              isHovered={isHovered}
              isOtherHovered={isOtherHovered}
              depthScale={depthScale}
              isBackHalf={isBackHalf}
              isMobile={isMobile}
              onHover={(hover) => {
                setHoveredCardId(hover ? card.id : null);
                if (hover) {
                  setFlippedCardId(card.id);
                }
              }}
              onSelect={() => onSelectCard(card)}
              isReducedMotion={isReducedMotion}
            />
          </group>
        );
      })}
    </>
  );
}
