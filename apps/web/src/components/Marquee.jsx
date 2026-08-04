import React, { useEffect, useRef, useState } from 'react';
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
 *
 * The strip is filled by repeating one run of the words enough times to cover
 * the screen, then sliding by exactly one run's width. Because every run is
 * identical, the end of a cycle is pixel-identical to its start and the loop is
 * invisible. The count has to be measured rather than fixed: a pair of runs is
 * seamless only while a single run is wider than the strip, so shortening the
 * word list — or a wider monitor — opens a gap of empty rule. Hence copies
 * enough to span the viewport, plus one to cover the distance travelled.
 */
function Marquee({ words = [], speed = 42, className = '' }) {
  const reduced = useReducedMotion();
  const viewportRef = useRef(null);
  const runRef = useRef(null);
  const [copies, setCopies] = useState(2);

  useEffect(() => {
    if (reduced) return undefined;

    const measure = () => {
      const runWidth = runRef.current?.offsetWidth ?? 0;
      const viewWidth = viewportRef.current?.offsetWidth ?? 0;
      if (!runWidth || !viewWidth) return;
      setCopies(Math.max(2, Math.ceil(viewWidth / runWidth) + 1));
    };

    measure();

    const observer = new ResizeObserver(measure);
    if (viewportRef.current) observer.observe(viewportRef.current);
    // The webfont lands after first paint and every word changes width with
    // it, so a run measured too early is measured wrong.
    document.fonts?.ready.then(measure).catch(() => {});

    return () => observer.disconnect();
  }, [reduced, words]);

  const run = (key, ref) => (
    <span key={key} ref={ref} className="marquee__run" aria-hidden="true">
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
        <div className="marquee__track marquee__track--static">{run('static')}</div>
      </div>
    );
  }

  return (
    <div ref={viewportRef} className={`marquee ${className}`}>
      <div
        className="marquee__track"
        style={{
          animationDuration: `${speed}s`,
          // One run's width, expressed against the whole track. `speed` stays
          // the time to travel that width, so more copies make the ribbon
          // longer without making it faster.
          '--marquee-shift': `-${100 / copies}%`,
        }}
      >
        {Array.from({ length: copies }, (_, i) => run(i, i === 0 ? runRef : undefined))}
      </div>
    </div>
  );
}

export default Marquee;
