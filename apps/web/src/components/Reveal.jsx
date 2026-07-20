import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { rise, calm, VIEWPORT } from '@/lib/motion';

/**
 * Reveals its children as they scroll into view.
 *
 * This is the workhorse of the whole site — if something should animate on
 * scroll, wrap it in this rather than hand-rolling initial/whileInView props.
 * Honours prefers-reduced-motion by falling back to a plain fade.
 *
 * <Reveal delay={0.1}><h2>Heading</h2></Reveal>
 */
function Reveal({
  children,
  variants = rise,
  delay = 0,
  as = 'div',
  className,
  ...props
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as] ?? motion.div;

  return (
    <Tag
      className={className}
      variants={reduced ? calm : variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      transition={delay ? { delay } : undefined}
      {...props}
    >
      {children}
    </Tag>
  );
}

/**
 * Container that releases its <Reveal> children one after another.
 * Children should use `variants` without their own whileInView.
 */
export function RevealGroup({
  children,
  className,
  staggerChildren = 0.1,
  delayChildren = 0,
  as = 'div',
  ...props
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as] ?? motion.div;

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: reduced
            ? { staggerChildren: 0 }
            : { staggerChildren, delayChildren },
        },
      }}
      {...props}
    >
      {children}
    </Tag>
  );
}

/** A child of RevealGroup. Animates when the parent says so, not on its own. */
export function RevealItem({ children, variants = rise, className, as = 'div', ...props }) {
  const reduced = useReducedMotion();
  const Tag = motion[as] ?? motion.div;

  return (
    <Tag className={className} variants={reduced ? calm : variants} {...props}>
      {children}
    </Tag>
  );
}

export default Reveal;
