export const MOTION = {
  spring: {
    stiffness: 120,
    damping: 20,
    mass: 0.8,
  },
  ease: [0.22, 1, 0.36, 1],
  duration: 0.8,
  reveal: {
    initial: {
      opacity: 0,
      y: 80,
      rotateX: -12,
      scale: 0.96,
      filter: "blur(8px)",
    },
    animate: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  },
};
