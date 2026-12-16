import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

/**
 * Subtle 2px reading progress indicator pinned at the top of the viewport.
 */
export function ScrollProgress() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#3B82F6] origin-left z-50 pointer-events-none"
    />
  );
}
