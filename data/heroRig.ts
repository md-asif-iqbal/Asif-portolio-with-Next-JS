import * as THREE from "three";

export const HERO_RIG = {
  CORE_RADIUS: 0.95,
  INNER_CORE_RADIUS: 0.42,
  SHELL_RADIUS: 1.18,

  // RING_A (mint, card track): radius 2.7, tilt X 66deg, tilt Z 10deg, tube radius 0.024
  RING_A: {
    color: "#7CF2D4",
    dimColor: "#2B6B5C",
    radius: 2.7,
    tiltX: (66 * Math.PI) / 180,
    tiltZ: (10 * Math.PI) / 180,
    tubeRadius: 0.024,
    lapDuration: 9, // seconds (clockwise)
  },

  // RING_B (violet): radius 3.35, tilt X -56deg, tilt Z -18deg, tube radius 0.018
  RING_B: {
    color: "#A98BFF",
    dimColor: "#4A3F7A",
    radius: 3.35,
    tiltX: (-56 * Math.PI) / 180,
    tiltZ: (-18 * Math.PI) / 180,
    tubeRadius: 0.018,
    lapDuration: -14, // seconds (counter-clockwise)
  },

  CARD_COUNT: 6,
  CARD_SIZE: [1.35, 0.85, 0.05] as [number, number, number],
  CARD_LAP_DURATION: 40, // 40s per lap
  CARD_ORBIT: {
    count: 6,
    lapDuration: 40,
  },
  BALL_RADIUS: 0.075,
  FLOOR_RING_RADIUS: 2.2,
  BOUNDING_SPHERE_RADIUS: 3.5,

  // Desktop vs Mobile Camera configurations
  CAMERA: {
    desktop: {
      position: [0, 0.8, 11.5] as [number, number, number],
      fov: 38,
      target: [0, 0.8, 0] as [number, number, number],
    },
    mobile: {
      position: [0, 0.6, 13] as [number, number, number],
      fov: 45,
      target: [0, 0.6, 0] as [number, number, number],
    },
  },

  // RENDER ORDERS (Strict Layer Hierarchy)
  RENDER_ORDER: {
    SHELL: 0,
    CORE: 1,
    RINGS: 2,
    CARDS: 3,
    BALLS_SPARKS: 5,
    ELECTRIC_ARCS: 6,
  },
};

// 3D Circle Curve in local XY plane
export class CircleCurve3D extends THREE.Curve<THREE.Vector3> {
  radius: number;
  constructor(radius: number) {
    super();
    this.radius = radius;
  }

  getPoint(t: number, optionalTarget = new THREE.Vector3()): THREE.Vector3 {
    const angle = t * Math.PI * 2;
    return optionalTarget.set(
      Math.cos(angle) * this.radius,
      Math.sin(angle) * this.radius,
      0
    );
  }
}

// Validation assertions mandated by v9.1:
// 1. RING_A.radius - SHELL_RADIUS >= 1.3 (2.7 - 1.18 = 1.52 >= 1.3)
// 2. RING_B.radius - RING_A.radius >= 0.5 (3.35 - 2.7 = 0.65 >= 0.5)
// 3. Min distance from origin to RING_A >= SHELL_RADIUS + 1.2 = 2.38
// 4. Core diameter / RING_A diameter between 0.30 and 0.38
export function verifyRigBudget(): {
  ringClearance: boolean;
  ringSeparation: boolean;
  minOriginDistance: boolean;
  coreRingRatio: number;
  coreRatioValid: boolean;
} {
  const ringClearance = HERO_RIG.RING_A.radius - HERO_RIG.SHELL_RADIUS >= 1.3;
  const ringSeparation = HERO_RIG.RING_B.radius - HERO_RIG.RING_A.radius >= 0.5;
  const minOriginDistance = HERO_RIG.RING_A.radius >= HERO_RIG.SHELL_RADIUS + 1.2;
  const coreRingRatio = (2 * HERO_RIG.CORE_RADIUS) / (2 * HERO_RIG.RING_A.radius);
  const coreRatioValid = coreRingRatio >= 0.30 && coreRingRatio <= 0.38;

  return {
    ringClearance,
    ringSeparation,
    minOriginDistance,
    coreRingRatio,
    coreRatioValid,
  };
}
