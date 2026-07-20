/**
 * Shared motion vocabulary.
 *
 * The site has one motion personality: cinematic. Slow, confident, expo-eased.
 * Everything that animates pulls its timing from here so the whole site moves
 * like one piece of film rather than a pile of individual effects.
 *
 * If a change should apply everywhere, change it here — not in a page.
 */

/** Expo-out. Fast start, long gentle settle. The signature of the whole site. */
export const EASE = [0.22, 1, 0.36, 1];

/** Soft in-out, for things that move both ways (parallax, hovers). */
export const EASE_SOFT = [0.4, 0, 0.2, 1];

export const DURATION = {
  fast: 0.3,
  base: 0.5,
  slow: 0.8,
};

/**
 * Rise up into place. The default entrance for almost everything.
 *
 * The travel is deliberately short. An earlier version moved 28px with a long
 * duration, which — multiplied across every heading and section on a page —
 * read as the whole page dropping in at once rather than as content settling.
 * Motion here should be noticed only in passing.
 */
export const rise = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.base, ease: EASE },
  },
};

/**
 * Slightly softer entrance for larger blocks. Kept as a separate name so call
 * sites don't need changing, but no longer blurs: stacking blur burn-off on top
 * of movement was the single biggest contributor to the "everything splashes
 * in" feeling, and it costs a filter repaint on every frame.
 */
export const riseBlur = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.base, ease: EASE },
  },
};

export const fade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: DURATION.base, ease: EASE } },
};

/** Slide in from a side. Pass 'left' or 'right'. */
export const slideFrom = (side = 'left') => ({
  hidden: { opacity: 0, x: side === 'left' ? -18 : 18 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: DURATION.base, ease: EASE },
  },
});

/**
 * Parent container that releases its children one after another.
 * Children must use a variant with `hidden`/`visible` states.
 */
export const stagger = (staggerChildren = 0.1, delayChildren = 0) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren },
  },
});

/** Standard viewport config: fire once, slightly before the element is centred. */
export const VIEWPORT = { once: true, margin: '0px 0px -12% 0px' };

/**
 * A plain fade, used in place of any variant when the visitor has asked their
 * system for reduced motion. Opacity alone doesn't trigger vestibular
 * discomfort, so content still appears rather than snapping in dead.
 */
export const calm = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3, ease: EASE } },
};
