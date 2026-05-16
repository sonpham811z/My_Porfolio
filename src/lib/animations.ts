// ============================================
// CENTRALIZED ANIMATION VARIANTS
// All Framer Motion animations live here
// Import and reuse across components
// ============================================

import type { Variants, Transition } from "framer-motion";

// ---- Default transition curves ----

/** Smooth easing for most animations */
export const smoothTransition: Transition = {
  duration: 0.6,
  ease: [0.25, 0.1, 0.25, 1],
};

/** Slightly slower cinematic feel */
export const cinematicTransition: Transition = {
  duration: 0.8,
  ease: [0.16, 1, 0.3, 1],
};

/** Spring for interactive elements */
export const springTransition: Transition = {
  type: "spring",
  stiffness: 100,
  damping: 15,
};

// ---- Fade variants ----

/** Standard fade-in from below — most common reveal */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: smoothTransition,
  },
};

/** Fade-in from above */
export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: smoothTransition,
  },
};

/** Simple opacity fade */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8 },
  },
};

/** Fade-in from left */
export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: cinematicTransition,
  },
};

/** Fade-in from right */
export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: cinematicTransition,
  },
};

// ---- Blur reveal ----

/** Text starts blurred, sharpens into focus */
export const blurReveal: Variants = {
  hidden: {
    opacity: 0,
    filter: "blur(10px)",
    y: 10,
  },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

// ---- Scale variants ----

/** Subtle scale-in effect */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: smoothTransition,
  },
};

// ---- Stagger containers ----

/** Parent container that staggers children's animations */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

/** Slower stagger for hero elements */
export const heroStagger: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

/** Child item in a staggered container */
export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: smoothTransition,
  },
};

// ---- Navigation ----

/** Nav menu open/close */
export const navMenuVariants: Variants = {
  closed: { opacity: 0, scale: 0.95 },
  open: {
    opacity: 1,
    scale: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

/** Individual nav item */
export const navItemVariants: Variants = {
  closed: { opacity: 0, x: 20 },
  open: {
    opacity: 1,
    x: 0,
    transition: smoothTransition,
  },
};

// ---- Scroll indicator ----

/** Bouncing scroll-down arrow */
export const scrollIndicator: Variants = {
  initial: { y: 0, opacity: 0.6 },
  animate: {
    y: [0, 8, 0],
    opacity: [0.6, 1, 0.6],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// ---- Hover effects ----

/** Subtle lift on hover — use with whileHover */
export const hoverLift = {
  y: -4,
  transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const },
};

/** Card glow on hover */
export const hoverGlow = {
  boxShadow: "0 0 30px rgba(59, 130, 246, 0.15), 0 0 60px rgba(59, 130, 246, 0.05)",
  borderColor: "rgba(59, 130, 246, 0.3)",
  transition: { duration: 0.3 },
};

// ---- Viewport settings for scroll triggers ----

/** Standard viewport trigger — animate when 20% visible */
export const viewportOnce = {
  once: true,
  amount: 0.2 as const,
};

/** More aggressive trigger — animate when just entering */
export const viewportEarly = {
  once: true,
  amount: 0.1 as const,
};
