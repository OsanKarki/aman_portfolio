import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE, VIEWPORT } from '@/lib/motion';

/**
 * A headline that fades gently into place as it comes into view.
 *
 * Marking a word with `*` renders it in the accent colour:
 *   <KineticHeadline text="Your *dance* is your cinema" />
 */
function KineticHeadline({ text, className = '', as = 'h1', delay = 0, once = true }) {
  const reduced = useReducedMotion();
  const Tag = motion[as] ?? motion.h1;
  const words = text.split(' ');

  if (reduced) {
    return (
      <Tag
        className={className}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={once ? VIEWPORT : { ...VIEWPORT, once: false }}
        transition={{ duration: 0.3 }}
      >
        {words.map((w, i) => (
          <span key={i} className={w.startsWith('*') ? 'text-primary' : undefined}>
            {w.replace(/\*/g, '')}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </Tag>
    );
  }

  // The headline animates as one piece: a short fade with a small lift.
  //
  // This used to release each word separately, rising half an em and burning
  // off a 12px blur over a full second. On a page with four or five headings
  // the effect compounded into everything cascading down the screen at once,
  // which read as the page splashing in rather than as emphasis. Accent words
  // are still coloured — that was the part carrying meaning.
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={once ? VIEWPORT : { ...VIEWPORT, once: false }}
      transition={{ duration: 0.5, ease: EASE, delay }}
    >
      {words.map((word, i) => (
        <span key={i} className={word.startsWith('*') ? 'text-primary' : undefined}>
          {word.replace(/\*/g, '')}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}

export default KineticHeadline;
