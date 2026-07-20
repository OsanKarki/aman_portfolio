import React from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * A slow horizontal ribbon of words.
 *
 * Deliberately restrained — thin rule above and below, muted type, a long
 * duration. It reads as a film credit crawl rather than a sale banner, which is
 * what keeps it inside the cinematic personality.
 *
 * Runs on a CSS animation rather than framer-motion so it stays on the
 * compositor and costs nothing while the visitor scrolls past it.
 */
function Marquee({ words = [], speed = 42, reverse = false, className = '' }) {
  const reduced = useReducedMotion();

  // Two identical runs sit side by side; translating one full run left looks
  // continuous because the second run has already taken its place.
  const run = (
    <span className="marquee__run" aria-hidden="true">
      {words.map((word, i) => (
        <span key={i} className="marquee__word">
          {word}
          <span className="marquee__dot">&bull;</span>
        </span>
      ))}
    </span>
  );

  if (reduced) {
    // No crawl. Show the words once, centred, as a static strip.
    return (
      <div className={`marquee marquee--static ${className}`}>
        <div className="marquee__track marquee__track--static">{run}</div>
      </div>
    );
  }

  return (
    <div className={`marquee ${className}`}>
      <div
        className="marquee__track"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {run}
        {run}
      </div>
    </div>
  );
}

export default Marquee;
