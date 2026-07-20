import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

/**
 * Drifts its children vertically as the section passes through the viewport.
 *
 * Keep `distance` small — 40 to 90px. The effect should register as depth, not
 * as an element sliding around. Anything larger starts to look like a bug.
 */
function Parallax({ children, distance = 60, className = '', ...props }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Linear against scroll position — easing here would feel like lag.
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  if (reduced) {
    return (
      <div ref={ref} className={className} {...props}>
        {children}
      </div>
    );
  }

  return (
    <motion.div ref={ref} style={{ y }} className={className} {...props}>
      {children}
    </motion.div>
  );
}

/**
 * Parallax for a background image inside a `relative overflow-hidden` parent.
 * Scales the image up first so the drift never exposes an empty edge.
 */
export function ParallaxImage({
  src,
  alt = '',
  distance = 80,
  className = '',
  imgClassName = '',
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={reduced ? undefined : { y }}
        // Oversized and pulled up so the vertical drift never exposes an edge.
        // Absolutely positioned rather than offset with a negative margin:
        // percentage margins resolve against the container's WIDTH, so
        // `-mt-[12.5%]` on a wide, short banner pulled the image up by far more
        // than intended and left bare background along the bottom edge. `top`
        // on an absolutely positioned element resolves against height, which is
        // what this actually wants.
        className={`${
          reduced
            ? 'absolute inset-0 w-full h-full object-cover'
            : 'absolute left-0 -top-[12.5%] w-full h-[125%] object-cover'
        } ${imgClassName}`}
      />
    </div>
  );
}

export default Parallax;
