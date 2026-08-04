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
 * Length of the crossfade between two shots, in ms.
 *
 * This also settles an old problem: YouTube paints its "up next" endscreen
 * cards over the last ~15-20s of a clip and no embed flag turns them off. A
 * shot is replaced long before it can run that far, so they never appear.
 */
const FADE_MS = 1000;

/**
 * How far past its start point an incoming player must have travelled before
 * we believe it. `playerState === PLAYING` arrives the moment YouTube *intends*
 * to play, which is often still mid-buffer; a currentTime that has actually
 * advanced is proof there are decoded frames to show.
 *
 * Set past YouTube's own control-overlay timeout, not just past the buffer: a
 * player that has only just started is still painting its play/prev/next
 * furniture over the picture, and those icons would fade up with the shot.
 * By this point it has auto-hidden them and the frame is clean.
 */
const SETTLE_S = 1.0;

/**
 * The same test for the very first shot, where the trade-off is different.
 *
 * Mid-page there is already a picture on screen, so waiting out YouTube's
 * control overlay costs nothing. On arrival that wait is the whole hero sitting
 * black, so it is worth trimming to the minimum that still comes up clean.
 *
 * Measured rather than guessed: at 0.6s the play/prev/next icons were still
 * painted over the frame; by ~2s they had auto-hidden. 2.2s clears them with a
 * little margin and puts the footage on screen at ~4s instead of ~7s.
 */
const FIRST_SETTLE_S = 0.1;

/** How far the artwork leans toward the cursor, in px. Keep it small. */
const TILT = 14;

/** The shots the hero moves through, normalised and never empty when used. */
const shots = (Array.isArray(site.heroShots) && site.heroShots.length > 0
  ? site.heroShots
  : [{ videoId: site.heroVideoId, start: site.heroVideoStart ?? 0 }]
).filter((shot) => Boolean(shot.videoId));

/**
 * A background player: no chrome, no keyboard, no related videos, muted so it
 * is allowed to autoplay, and reporting back over the JS API so we can tell
 * buffering apart from playing.
 */
function embedSrc({ videoId, start }) {
  const params = new URLSearchParams({
    autoplay: '1',
    mute: '1',
    controls: '0',
    modestbranding: '1',
    rel: '0',
    playsinline: '1',
    disablekb: '1',
    fs: '0',
    iv_load_policy: '3',
    cc_load_policy: '0',
    loop: '1',
    playlist: videoId,
    start: String(Math.round(start ?? 0)),
    enablejsapi: '1',
  });
  return `https://www.youtube-nocookie.com/embed/${videoId}?${params}`;
}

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
  // Two players, alternating: one on screen, one loading the next shot behind
  // it. Indexed by slot, so slot 0 and slot 1 are interchangeable.
  const frameRefs = [useRef(null), useRef(null)];
  const [videoReady, setVideoReady] = useState(false);
  // Which slot is on screen, and what each slot is currently showing. Slot 1
  // stays empty until the first shot change is queued, so the page opens with
  // exactly one player loading.
  const [visible, setVisible] = useState(0);
  const [loaded, setLoaded] = useState([shots[0], null]);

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

  // --- the shot rotation ---------------------------------------------------
  const usingFile = Boolean(site.heroVideoFile);
  const usingYouTube = !usingFile && shots.length > 0 && !reduced;

  useEffect(() => {
    if (!usingYouTube) return undefined;

    const hold = (site.heroShotSeconds ?? 11) * 1000;

    // All of this is deliberately plain local state rather than React state:
    // the message handler runs dozens of times a second and must read the
    // current values, not the ones captured at its last render.
    let onScreen = 0; // slot currently visible
    let shotIndex = 0; // which shot that slot is showing
    let incoming = null; // slot loading the next shot, or null
    let started = false; // has the first shot ever appeared
    let holdTimer = null;
    let pauseTimer = null;
    // What each slot was asked to play, so we can tell a settled player from
    // one that is still buffering at the same timestamp, plus the last state
    // and playhead each has reported.
    const showing = [shots[0], null];
    const state = [null, null];
    const time = [0, 0];

    const command = (slot, func, args = []) =>
      frameRefs[slot].current?.contentWindow?.postMessage(
        JSON.stringify({ event: 'command', func, args }),
        '*'
      );

    // Hand the next shot to the off-screen player. Nothing changes on screen
    // yet — we are only asking it to start buffering. It gets its turn in
    // `reveal`, once it proves it is actually playing.
    const queueNext = () => {
      if (incoming !== null) return;
      const slot = 1 - onScreen;
      shotIndex = (shotIndex + 1) % shots.length;
      incoming = slot;
      showing[slot] = shots[shotIndex];
      // Forget what this slot last reported. Its old playhead would clear the
      // settled test on arrival and reveal a player that is still buffering.
      state[slot] = null;
      time[slot] = 0;
      setLoaded((prev) => {
        const next = [...prev];
        next[slot] = shots[shotIndex];
        return next;
      });
    };

    const reveal = (slot) => {
      const outgoing = onScreen;
      onScreen = slot;
      incoming = null;
      setVisible(slot);
      // Silence the outgoing player once it is fully hidden — leaving it
      // running would pull a second video stream for no reason. It reloads
      // from scratch when its turn comes round again.
      //
      // Well clear of the fade, not at the end of it: a paused player paints
      // YouTube's big play/prev/next overlay, and at exactly FADE_MS that
      // overlay lands on an element still a few percent visible, which shows
      // up as ghost icons over the new shot.
      pauseTimer = setTimeout(() => command(outgoing, 'pauseVideo'), FADE_MS * 2);
      holdTimer = setTimeout(queueNext, hold);
    };

    const onMessage = (event) => {
      const slot = frameRefs.findIndex(
        (ref) => ref.current?.contentWindow === event.source
      );
      if (slot < 0) return;

      let data;
      try {
        data = JSON.parse(event.data);
      } catch {
        return; // the player also emits non-JSON chatter
      }

      const info = data?.info;
      if (!info) return;

      // The player reports state and playhead in separate messages, so each
      // slot's picture of itself is built up across them rather than read out
      // of any single one.
      if (typeof info.playerState === 'number') state[slot] = info.playerState;
      if (typeof info.currentTime === 'number') time[slot] = info.currentTime;

      const start = showing[slot]?.start ?? 0;
      // The one test that matters: is this player past its own start point and
      // still playing? Then it has decoded frames and can be shown without a
      // buffering flash. The bar is lower for the opening shot — see
      // FIRST_SETTLE_S.
      const bar = started ? SETTLE_S : FIRST_SETTLE_S;
      const settled = state[slot] === YT_PLAYING && time[slot] > start + bar;
      if (!settled) return;

      if (!started && slot === onScreen) {
        started = true;
        setVideoReady(true);
        holdTimer = setTimeout(queueNext, hold);
      } else if (slot === incoming) {
        reveal(slot);
      }
    };

    window.addEventListener('message', onMessage);
    return () => {
      window.removeEventListener('message', onMessage);
      clearTimeout(holdTimer);
      clearTimeout(pauseTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- frameRefs are stable
  }, [usingYouTube]);

  // Each player has to be told to report back; the id is echoed on every
  // message but we route by source window, so it only needs to be unique.
  const handleFrameLoad = (slot) => () =>
    frameRefs[slot].current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'listening', id: `hero-${slot}` }),
      '*'
    );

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
        // `mx-auto` is load-bearing: index.css caps every <p> at 65ch, so
        // without it this box is narrower than the column and sits flush left
        // — the text centres inside the box and lands left of the page.
        className={`mt-6 mx-auto text-base sm:text-lg md:text-xl tracking-[0.22em] uppercase ${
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
            BOOK AN APPOINTMENT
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
        {/* The still is only a fallback — for reduced-motion visitors and for
            the case where no clip is configured. When a video is set the hero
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
            {/* The two players sit on top of each other and swap by opacity,
                so a shot change is a dissolve between two already-decoded
                pictures — the incoming one has been playing behind the
                outgoing one for a second or two by the time it appears.

                `key` on the src forces a fresh iframe per shot: reusing the
                element would leave the old video's last frame on screen while
                the new one negotiates, which is the flicker we're avoiding. */}
            {loaded.map((shot, slot) =>
              shot ? (
                <div
                  key={`${slot}-${shot.videoId}-${shot.start}`}
                  style={{ transitionDuration: `${FADE_MS}ms` }}
                  className={`absolute inset-0 transition-opacity ease-in-out ${
                    visible === slot ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {/* A 16:9 player can't "object-fit: cover", so size it off
                      the larger axis and centre it: whichever way the window is
                      shaped, the frame is always at least as big as the
                      section. */}
                  <iframe
                    ref={frameRefs[slot]}
                    onLoad={handleFrameLoad(slot)}
                    title=""
                    tabIndex={-1}
                    src={embedSrc(shot)}
                    allow="autoplay; encrypted-media"
                    // Scaled up so YouTube's own furniture — the watermark and
                    // the "More videos" strip it shows whenever the player
                    // isn't actively playing — sits outside the visible area.
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.78vh] h-[56.25vw] min-w-full min-h-full scale-[1.28] pointer-events-none"
                    // eslint-disable-next-line react/no-unknown-property -- newer than the rule's attribute list
                    credentialless=""
                  />
                </div>
              ) : null
            )}

            {/* A transparent shield laid over the players. The iframes are
                already pointer-events-none, but this guarantees no cursor or
                tap ever lands on YouTube's surface, so its hover/tap controls —
                the play/pause overlay and the prev/next affordances — never
                wake. */}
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
          <span>Co-founder &amp; Director</span>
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
