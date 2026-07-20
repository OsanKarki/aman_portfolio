import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { site } from '@/data/site';
import { EASE } from '@/lib/motion';

/** YT.PlayerState.PLAYING */
const YT_PLAYING = 1;

/**
 * Seconds before the true end to loop back. YouTube paints its "up next"
 * endscreen cards over the last ~15-20s of a clip — there's no embed flag that
 * turns them off, so we jump back to the start before they can appear and the
 * footage reads as a seamless, chrome-free background loop.
 */
const LOOP_TAIL = 20;

/** How far the artwork leans toward the cursor, in px. Keep it small. */
const TILT = 14;

/**
 * The home page's opening frame.
 *
 * Four ideas stacked, all of them continuous rather than one-shot — nothing
 * here "arrives", so it can't read as the page splashing in:
 *
 *  1. Real footage loops behind the title, over the still as an instant poster.
 *  2. The headline is knocked out of a dark wash, so the video plays brightly
 *     inside the letterforms and dimly everywhere else.
 *  3. The frame leans toward the cursor and drifts as you scroll away.
 *  4. Title-card typography: oversized, letterboxed, credits in the corners.
 *
 * The knockout is a `mix-blend-mode: multiply` layer: white glyphs multiply
 * against the video to leave it untouched, while the near-black field around
 * them crushes it down to a shadow. Where blending isn't supported the text
 * simply renders solid — see the @supports guard in index.css.
 */
function Hero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);

  // --- cursor lean ---------------------------------------------------------
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const leanX = useSpring(pointerX, { stiffness: 60, damping: 20, mass: 0.6 });
  const leanY = useSpring(pointerY, { stiffness: 60, damping: 20, mass: 0.6 });

  const handlePointerMove = (event) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    // -1..1 from the centre of the section
    pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * -2 * TILT);
    pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * -2 * TILT);
  };

  const resetLean = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  // --- scroll away ---------------------------------------------------------
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const artScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  // --- the looping clip ----------------------------------------------------
  const usingFile = Boolean(site.heroVideoFile);
  const usingYouTube = !usingFile && Boolean(site.heroVideoId) && !reduced;

  useEffect(() => {
    if (!usingYouTube) return undefined;

    const start = site.heroVideoStart ?? 0;
    // Latched while we're seeking back so the flood of time updates doesn't
    // fire seekTo dozens of times; released once we've landed near the start.
    let looping = false;

    const onMessage = (event) => {
      if (event.source !== frameRef.current?.contentWindow) return;

      let data;
      try {
        data = JSON.parse(event.data);
      } catch {
        return; // the player also emits non-JSON chatter
      }

      const info = data?.info;
      if (!info) return;

      if (info.playerState === YT_PLAYING) setVideoReady(true);

      // Pre-empt the endscreen: once we're within LOOP_TAIL of the end, seek
      // straight back to the start rather than letting the clip run into the
      // "up next" cards YouTube overlays at the tail.
      const { currentTime, duration } = info;
      if (typeof currentTime === 'number' && duration > 0) {
        if (!looping && currentTime >= duration - LOOP_TAIL) {
          looping = true;
          frameRef.current?.contentWindow?.postMessage(
            JSON.stringify({ event: 'command', func: 'seekTo', args: [start, true] }),
            '*'
          );
        } else if (looping && currentTime < start + 2) {
          looping = false;
        }
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [usingYouTube]);

  const handleFrameLoad = () => {
    frameRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'listening', id: site.heroVideoId }),
      '*'
    );
  };

  /**
   * The hero's content column, rendered twice — once inside the blended
   * knockout layer (headline visible, rest holding space) and once in the
   * readable layer above it (headline holding space, rest visible).
   *
   * Placeholders keep their box but are hidden from painting and from
   * assistive tech; the duplicated buttons are plain divs rather than real
   * links so there is only ever one focusable copy of each control.
   */
  const column = ({ showHeadline }) => (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      {/* The initials T-D-D are lifted out of the knockout and painted solid
          accent in the readable layer above it, so they read as a monogram
          against the video-filled remainder.

          In the blended copy they're set to the same colour as the field so
          they vanish into it rather than knocking a hole the yellow would have
          to cover; in the readable copy the rest of the word goes transparent
          so only the initials show. Both copies keep every glyph, which is
          what keeps the two layers in register. */}
      <p
        aria-hidden={!showHeadline}
        className={`font-black leading-[0.86] tracking-[-0.03em] text-[clamp(2.75rem,12.5vw,11rem)] ${
          showHeadline ? 'text-white' : 'text-transparent'
        }`}
      >
        {'THE DANCE DIRECTOR'.split(' ').map((word, i) => (
          <span key={word}>
            <span className={showHeadline ? 'text-[#1c1c1c]' : 'text-primary'}>
              {word[0]}
            </span>
            {word.slice(1)}
            {i < 2 ? ' ' : ''}
          </span>
        ))}
      </p>

      <motion.p
        aria-hidden={showHeadline}
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
        className={`mt-6 text-base sm:text-lg md:text-xl tracking-[0.22em] uppercase ${
          showHeadline ? 'invisible' : 'text-white/85'
        }`}
      >
        {site.tagline}
      </motion.p>

      <motion.div
        aria-hidden={showHeadline}
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25, ease: EASE }}
        className={`mt-9 flex flex-col sm:flex-row gap-4 justify-center items-center ${
          showHeadline ? 'invisible' : 'pointer-events-auto'
        }`}
      >
        {/* Identical markup in both layers — the placeholder copy is merely
            made unfocusable. Hand-built stand-ins were 12-24px off, which is
            enough to knock the two columns out of register. */}
        <Link to="/register" tabIndex={showHeadline ? -1 : undefined}>
          <Button
            size="lg"
            tabIndex={showHeadline ? -1 : undefined}
            className="group bg-primary text-black hover:bg-primary/90 px-8 py-6 text-base font-bold tracking-wide active:scale-[0.98] transition-all duration-300"
          >
            BOOK A CLASS
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </Link>
        <Link to="/about" tabIndex={showHeadline ? -1 : undefined}>
          <Button
            size="lg"
            variant="outline"
            tabIndex={showHeadline ? -1 : undefined}
            className="bg-white/5 backdrop-blur-sm border-2 border-white/25 text-white hover:bg-white/15 hover:border-white/60 px-8 py-6 text-base font-bold tracking-wide active:scale-[0.98] transition-all duration-300"
          >
            SEE THE JOURNEY
          </Button>
        </Link>
      </motion.div>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetLean}
      className="relative isolate -mt-20 min-h-[100dvh] flex items-center justify-center overflow-hidden letterbox grain"
    >
      {/* The visible wordmark is painted twice across two blended layers, so
          the page's actual heading lives here instead — announced once, and
          carrying the tagline for search results. */}
      <h1 className="sr-only">
        {site.name} — {site.tagline}
      </h1>

      {/* ---- artwork ------------------------------------------------------ */}
      <motion.div
        style={reduced ? undefined : { x: leanX, y: leanY, scale: artScale }}
        // Oversized so leaning and scaling never expose an edge.
        className="absolute -inset-[3%] z-0"
      >
        {/* The still is only a fallback now — for reduced-motion visitors and
            for the case where no clip is configured. When a video is set it
            goes straight to footage rather than showing a photo first. */}
        {!usingYouTube && !usingFile && (
          <img
            src={site.images.hero}
            alt="Aman Adhikari mid-performance"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {usingFile && (
          <video
            src={site.heroVideoFile}
            autoPlay
            muted
            loop
            playsInline
            poster={site.images.hero}
            onPlaying={() => setVideoReady(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {usingYouTube && (
          <div
            aria-hidden="true"
            className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* A 16:9 player can't "object-fit: cover", so size it off the
                larger axis and centre it: whichever way the window is shaped,
                the frame is always at least as big as the section. */}
            <iframe
              ref={frameRef}
              onLoad={handleFrameLoad}
              title=""
              tabIndex={-1}
              src={`https://www.youtube-nocookie.com/embed/${site.heroVideoId}?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&playsinline=1&disablekb=1&fs=0&iv_load_policy=3&cc_load_policy=0&loop=1&playlist=${site.heroVideoId}&start=${site.heroVideoStart ?? 0}&enablejsapi=1`}
              allow="autoplay; encrypted-media"
              // Scaled up so YouTube's own furniture — the watermark and the
              // "More videos" strip it shows whenever the player isn't actively
              // playing — sits outside the visible area.
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.78vh] h-[56.25vw] min-w-full min-h-full scale-[1.28] pointer-events-none"
              // eslint-disable-next-line react/no-unknown-property -- newer than the rule's attribute list
              credentialless=""
            />

            {/* A transparent shield laid over the player. The iframe is already
                pointer-events-none, but this guarantees no cursor or tap ever
                lands on YouTube's surface, so its hover/tap controls — the
                play/pause overlay and the prev/next affordances — never wake. */}
            <div className="absolute inset-0 z-[1]" aria-hidden="true" />
          </div>
        )}
      </motion.div>

      {/* ---- knockout headline --------------------------------------------
          Both this and the readable layer below are absolutely positioned and
          render the SAME column — headline, tagline, buttons — differing only
          in which parts are visible. That's what keeps them registered on top
          of each other. Centring two columns of different heights
          independently drifts them apart and the tagline lands on the
          headline's second line. */}
      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        // Until there are frames to knock the letters out of, the layer stops
        // blending and simply renders the headline solid. Without this the
        // wordmark would multiply against an empty background and be the same
        // colour as the page — invisible for the second or two the player
        // takes to boot.
        className={`hero-knockout absolute inset-0 z-10 flex items-center justify-center ${
          videoReady ? 'is-live' : ''
        }`}
      >
        {column({ showHeadline: true })}
      </motion.div>

      {/* ---- readable layer ----------------------------------------------- */}
      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
      >
        {column({ showHeadline: false })}
      </motion.div>

      {/* ---- title-card credits ------------------------------------------- */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-5 sm:px-8 pb-8 sm:pb-10">
        {/* Side credits only — the scroll cue is pulled out below so the
            uneven widths of these two labels can't shove it off-centre, the
            way justify-between with a middle child does. */}
        <div className="hidden sm:flex items-end justify-between gap-6 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-white/55">
          <span>Choreography &amp; Dance Direction</span>
          <span>{site.owner}</span>
        </div>

        {/* Scroll cue, centred to the section itself rather than to whatever
            space the credits happen to leave. */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="absolute inset-x-0 bottom-8 sm:bottom-10 flex flex-col items-center gap-2.5 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-white/55"
        >
          Scroll
          <span className="chevrons" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </motion.span>
      </div>
    </section>
  );
}

export default Hero;
