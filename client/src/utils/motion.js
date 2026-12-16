// Smooth spring & cubic-bezier transitions across the entire app
export const smoothEase = [0.22, 1, 0.36, 1];

export const smoothSpring = {
  type: "spring",
  stiffness: 260,
  damping: 26,
  mass: 0.8,
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
};

export const fadeUpSmooth = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      ease: smoothEase,
    },
  },
};

export const scaleFadeSmooth = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.78,
      ease: smoothEase,
    },
  },
};
