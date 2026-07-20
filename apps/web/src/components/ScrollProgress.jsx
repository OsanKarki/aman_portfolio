import React from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';

/**
 * A hairline of accent colour across the very top of the window showing how far
 * down the page the visitor is. Small, but it's the thing that makes a long
 * scrolling page feel navigable rather than endless.
 */
function ScrollProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // The spring stops the bar from twitching on every scroll event.
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-primary"
    />
  );
}

export default ScrollProgress;
