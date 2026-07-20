import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play, Volume2, VolumeX } from 'lucide-react';
import { EASE, rise, calm } from '@/lib/motion';

/** Don't start a preview the instant the cursor clips the corner of a card. */
const HOVER_DELAY_MS = 140;

/**
 * Backstop only. The player normally announces itself the moment it starts
 * (see the message listener below) and we reveal it then. If those messages
 * never arrive — blocked, offline, an embed that refuses to play — show the
 * frame anyway rather than sitting on the thumbnail forever.
 */
const REVEAL_FALLBACK_MS = 2500;

/** YT.PlayerState.PLAYING — the point at which there are real frames on screen. */
const YT_PLAYING = 1;

/**
 * Whether previews play with sound, remembered across cards for this visit.
 *
 * Module scope rather than component state on purpose: turning sound on for one
 * card and then hovering the next should keep it on. Deliberately not persisted
 * to storage — a fresh visit should always start silent, because a page that
 * makes noise unprompted on load is hostile.
 */
let soundPreference = false;

/**
 * A performance: its thumbnail, a preview on hover, and the full video in a
 * lightbox on click.
 *
 * The original build embedded six live YouTube iframes straight into the grid,
 * loading six players before anyone pressed anything. Here nothing loads until
 * the visitor shows interest — hover mounts one player, leaving unmounts it,
 * and clicking hands the videoId up to the page for the lightbox.
 *
 * The card is a container with a transparent button stretched over it rather
 * than a <button> wrapping everything: an iframe cannot legally live inside a
 * button, and it would swallow the click that opens the lightbox.
 */
function VideoCard({ title, description, videoId, style, onPlay }) {
  const reduced = useReducedMotion();
  const [fallback, setFallback] = useState(false);
  const [preview, setPreview] = useState(false);
  // Separate from `preview`: the player is mounted but not yet worth showing.
  const [previewVisible, setPreviewVisible] = useState(false);
  const [soundOn, setSoundOn] = useState(soundPreference);
  const timer = useRef(null);
  const frameTimer = useRef(null);
  const frameRef = useRef(null);

  // Not every upload has a maxresdefault. When one is missing YouTube doesn't
  // 404 — it serves a 120x90 grey placeholder with a 200, so onError never
  // fires. The only reliable tell is the decoded size, checked on load.
  const thumb = `https://img.youtube.com/vi/${videoId}/${fallback ? 'hqdefault' : 'maxresdefault'}.jpg`;

  const handleLoad = (event) => {
    if (!fallback && event.currentTarget.naturalWidth <= 121) setFallback(true);
  };

  useEffect(
    () => () => {
      clearTimeout(timer.current);
      clearTimeout(frameTimer.current);
    },
    []
  );

  /**
   * Speak to the embedded player. `enablejsapi=1` on the src opts the frame
   * into this postMessage protocol, which lets us mute/unmute the running
   * video instead of remounting the iframe with different parameters — a
   * remount would restart playback from zero every time sound is toggled.
   */
  const post = (payload) => {
    frameRef.current?.contentWindow?.postMessage(JSON.stringify(payload), '*');
  };

  /** Run a player method, e.g. mute / unMute. */
  const command = (func) => post({ event: 'command', func, args: [] });

  /** Subscribe to the player's state changes. Different message shape. */
  const listen = () => post({ event: 'listening', id: videoId });

  // Apply the current sound choice whenever the player becomes ready, so a
  // preference set on a previous card carries into this one.
  useEffect(() => {
    if (!previewVisible) return;
    command(soundOn ? 'unMute' : 'mute');
  }, [previewVisible, soundOn]);

  const startPreview = () => {
    // Touch devices report a spurious mouseenter on tap, and a visitor who has
    // asked for reduced motion should not get video moving at them either.
    if (reduced) return;
    if (!window.matchMedia('(hover: hover)').matches) return;
    clearTimeout(timer.current);
    // Re-read the shared preference here rather than at mount. Every card in
    // the grid mounts on page load, so a useState initialiser would capture
    // the value once and never see a later toggle on a different card.
    setSoundOn(soundPreference);
    timer.current = setTimeout(() => setPreview(true), HOVER_DELAY_MS);
  };

  const stopPreview = () => {
    clearTimeout(timer.current);
    clearTimeout(frameTimer.current);
    setPreview(false);
    setPreviewVisible(false);
  };

  /**
   * Reveal the player the instant it reports that it is playing.
   *
   * `enablejsapi=1` makes the embed post its state changes to us, but only
   * after we ask by sending `listening`. Waiting for PLAYING rather than a
   * fixed delay means the video appears exactly when there is something to
   * see — no arbitrary pause, and no black rectangle either.
   */
  const handlePreviewLoad = () => {
    listen();
    clearTimeout(frameTimer.current);
    frameTimer.current = setTimeout(() => setPreviewVisible(true), REVEAL_FALLBACK_MS);
  };

  useEffect(() => {
    if (!preview) return undefined;

    const onMessage = (event) => {
      if (event.source !== frameRef.current?.contentWindow) return;
      if (!/youtube(-nocookie)?\.com$/.test(new URL(event.origin).hostname)) return;

      let data;
      try {
        data = JSON.parse(event.data);
      } catch {
        return; // the player also sends non-JSON chatter
      }

      if (data?.info?.playerState === YT_PLAYING) {
        clearTimeout(frameTimer.current);
        setPreviewVisible(true);
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [preview]);

  const toggleSound = (event) => {
    // Without this the click falls through to the full-card button and opens
    // the lightbox instead of toggling sound.
    event.stopPropagation();
    const next = !soundOn;
    soundPreference = next;
    setSoundOn(next);
    command(next ? 'unMute' : 'mute');
  };

  return (
    <motion.div
      variants={reduced ? calm : rise}
      whileHover={reduced ? undefined : { y: -6 }}
      transition={{ duration: 0.4, ease: EASE }}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
      className="group relative overflow-hidden rounded-2xl bg-card border border-border/60 hover:border-primary/60 transition-colors duration-300"
    >
      <div className="relative aspect-video overflow-hidden bg-black">
        <img
          src={thumb}
          alt=""
          loading="lazy"
          onLoad={handleLoad}
          onError={() => setFallback(true)}
          className={`w-full h-full object-cover transition-all duration-700 ease-out ${
            previewVisible ? 'opacity-0' : 'opacity-80 group-hover:scale-105'
          }`}
        />

        {preview && (
          <iframe
            ref={frameRef}
            // `mute=1` is not optional: browsers block autoplay with sound, so
            // an unmuted preview would simply never start. Sound is turned on
            // afterwards via the API, which is permitted once the visitor has
            // clicked the speaker. `loop` needs an explicit playlist of the
            // same id to know what to repeat.
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&playsinline=1&disablekb=1&loop=1&playlist=${videoId}&enablejsapi=1`}
            title={`${title} preview`}
            tabIndex={-1}
            aria-hidden="true"
            onLoad={handlePreviewLoad}
            // Clicks must reach the buttons above, not the player.
            className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-500 ${
              previewVisible ? 'opacity-100' : 'opacity-0'
            }`}
            allow="autoplay; encrypted-media"
            // See VideoLightbox: the app is served with COEP credentialless.
            // eslint-disable-next-line react/no-unknown-property -- newer than the rule's attribute list
            credentialless=""
          />
        )}

        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 ${
            previewVisible ? 'opacity-40' : 'opacity-100'
          }`}
        />

        {style && (
          <span className="absolute top-3 left-3 z-10 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary bg-black/70 backdrop-blur px-2.5 py-1 rounded-full">
            {style}
          </span>
        )}

        {/* Sound toggle. Sits above the full-card button (z-30 over z-20) so it
            can be clicked without opening the lightbox, and only appears once
            there's actually something playing to listen to. */}
        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundOn ? `Mute ${title} preview` : `Unmute ${title} preview`}
          aria-pressed={soundOn}
          tabIndex={previewVisible ? 0 : -1}
          className={`absolute top-3 right-3 z-30 w-9 h-9 rounded-full bg-black/70 backdrop-blur flex items-center justify-center text-white hover:bg-black/90 hover:text-primary transition-all duration-300 ${
            previewVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>

        {/* The play badge steps aside once the preview is actually running. */}
        <span
          className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
            previewVisible ? 'opacity-0 scale-90' : 'opacity-100'
          }`}
        >
          <span className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-110">
            <Play className="h-6 w-6 text-black fill-black ml-0.5" />
          </span>
        </span>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold mb-1.5 transition-colors duration-200 group-hover:text-primary">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>

      {/* Stretched over the whole card so the click target covers the artwork
          and the caption, and so keyboard users get one focusable control. */}
      <button
        type="button"
        onClick={() => onPlay({ title, videoId })}
        onFocus={stopPreview}
        aria-label={`Play ${title}`}
        className="absolute inset-0 z-20 w-full h-full rounded-2xl"
      />
    </motion.div>
  );
}

export default VideoCard;
