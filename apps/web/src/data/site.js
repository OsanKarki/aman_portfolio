/**
 * Every piece of editable content on the site lives here.
 *
 * This is the file to open when the real videos, photos and contact details
 * are ready — nothing else needs to change. Each entry says what it expects.
 *
 * The invented testimonials that shipped with the original export are gone;
 * praise on the site is now the real Instagram wall instead, and every social
 * link points at a real profile. The phone number is the last thing left
 * blank — see the TODO.
 */

export const site = {
  name: 'The Dance Director',
  url: 'https://thedancedirector.com',
  tagline: 'Your dance is your cinema',
  owner: 'Aman Adhikari',
  role: 'co-founder and director',
  motto: 'Practice to learn, dance to grow.',

  contact: {
    email: 'info@thedancedirector.com',
    // TODO: real number. Left blank rather than inventing one.
    phone: '',
  },

  /**
   * Where the register form posts. `public/api/register.php` ships with the
   * build and emails the submission to the studio inbox via Hostinger's PHP.
   *
   * Vite's dev server does not execute PHP, so submitting from `npm run dev`
   * will always report a failure — that is expected, and the form says so
   * rather than pretending. Test it on the deployed site.
   *
   * Set to null to take the form offline: it will then tell people to email
   * instead of accepting details it cannot deliver.
   */
  registrationEndpoint: 'https://formspree.io/f/xaqrrbvr',

  /**
   * Cloudflare Turnstile public site key.
   */
  turnstileSiteKey: import.meta.env.VITE_TURNSTILE_SITE_KEY || '0x4AAAAAAEwNkFBQs7T2LACJ',

  social: {
    youtube: 'https://www.youtube.com/@AmanAdhikarifilms',
    instagram: 'https://www.instagram.com/amsad313/',
    x: 'https://x.com/TheDanceDirectr',
    facebook: 'https://www.facebook.com/share/19FhUZajn1/?mibextid=wwXIfr',
  },

  images: {
    logo: '/TheDanceDirectorFinalLogo.png',
    hero: 'https://horizons-cdn.hostinger.com/ad3b9746-08f1-49cf-b1f2-1dd6d82ec448/1233333333333333333333333333-YuQPS.png',
    portrait: '/portrait.jpg',
  },

  /**
   * The clip that loops behind the home page headline.
   *
   * `heroVideoId` is a YouTube id — swap it for any video from the channel.
   * `heroVideoStart` skips past titles or a slow opening so the hero lands on
   * actual movement. Set `heroVideoId` to null to fall back to the still image.
   *
   * `heroVideoFile` takes priority if set: a self-hosted muted mp4 starts in
   * milliseconds instead of the ~2s a YouTube player needs to boot. Worth
   * exporting a short clip for when there's time.
   */
  heroVideoId: 'UzrMmbtS89I',
  heroVideoStart: 145,
  heroVideoFile: '/hero-intro.mp4',

  /**
   * A single continuous take reads as static after a few seconds, so the hero
   * moves through a series of shots instead.
   *
   * Each entry is a clip and the second to enter it on — pick a moment that is
   * already in motion, since the shot only holds for `heroShotSeconds`. Order
   * is the order they play, then it wraps.
   *
   * These are never seeked on screen. The next shot is loaded into a second,
   * hidden player and only crossfaded in once that player reports it is really
   * playing — which is what keeps buffering out of sight. Add or reorder
   * freely; a single entry is valid too, and re-enters that same shot on the
   * same rhythm.
   */
  heroShotSeconds: 11,
  heroShots: [
    { videoId: 'UzrMmbtS89I', start: 145 }, // God's Plan
    { videoId: 'Ec8FX-rDfo8', start: 40 }, // Big Dawgs
    { videoId: 'IHWrgCGBCm8', start: 35 }, // Chaleya
    { videoId: '2eVTpqXHXcA', start: 30 }, // Chikiri Chikiri
    { videoId: 'soWfUE98pgI', start: 45 }, // I Just Might
  ],
};

/**
 * Performances shown on Work of Art and (the first three) on the home page.
 * `videoId` is the part of a YouTube URL after `v=`.
 * Thumbnails are pulled from YouTube automatically — no image needed.
 *
 * These are real uploads from youtube.com/@AmanAdhikarifilms. To add another,
 * copy the id out of the video's URL and follow the shape below. The
 * descriptions are plain summaries — rewrite them in Aman's own voice when
 * there's time; nothing here should claim more than the video shows.
 */
export const performances = [
  {
    title: 'Tu Mil Jaaye',
    description:
      'A dance short film set to “Tu Mil Jaaye”, the Arijit Singh and Ed Sheeran song from Shah Rukh Khan’s KING. Watch till the end.',
    videoId: 'sT9f3-PiLKI',
    style: 'Short Film',
  },
  {
    title: 'The Last Laugh',
    description:
      'It’s his birthday. The plan is perfect, the playlist is perfect. A Hindi tale of love and laughter, inspired by true events, for anyone who has ever told mummy “bas 5 minute” and told someone else “take your time”.',
    videoId: 'AFiP3R13DBI',
    style: 'Short Film',
  },
  {
    title: "God's Plan",
    description:
      'When life redirects his journey, he realizes that his plans were never broken, only reshaped. God’s Plan explores persistence, purpose, and the unseen meeting point between faith and effort.',
    videoId: 'UzrMmbtS89I',
    style: 'Short Film',
  },
  {
    title: 'Chikiri Chikiri',
    description:
      "Choreography to the track from Ram Charan's Peddi, shot across multiple locations, Chikiri Chikiri is presents every artist's dream to create.",
    videoId: '2eVTpqXHXcA',
    style: 'Short Film',
  },
  {
    title: 'I Just Might',
    description:
      'Set to “I Just Might” by Bruno Mars, this film brings that emotion to life through movement, rhythm, and storytelling. Because let’s be honest — when you’re going to meet someone you’re excited about, don’t you feel like dancing all the way?',
    videoId: 'soWfUE98pgI',
    style: 'Short Film',
  },
  {
    title: 'Premika Ne Pyaar Se',
    description:
      'Capturing the emotion, musicality, and essence of one of the most legendary dance sequences ever created, performed originally by Prabhu Deva!',
    videoId: 'V00w4OtXIi8',
    style: 'Choreography',
  },
  {
    title: 'Big Dawgs',
    description: 'Street-led choreography with a heavy, percussive bounce.',
    videoId: 'Ec8FX-rDfo8',
    style: 'Hip-Hop',
  },
  {
    title: 'Chaleya',
    description:
      'Shot at picturesque locations in New Delhi, as opposed to Mumbai in the movie, this dance video will touch your heart. P.S. — I received admiration from SRK himself for this one!',
    videoId: 'IHWrgCGBCm8',
    style: 'Choreography',
  },
  {
    title: 'Chahiye',
    description: 'An original music production in association with StudioAmsdance.',
    videoId: 'cTo1EiwASvU',
    style: 'Originals',
  },
  {
    title: 'Khajana',
    description: 'An original hip hop production in association with StudioAmsdance.',
    videoId: 'ocRpBPo9fVw',
    style: 'Originals',
  },
  {
    title: 'Chikkama',
    description: 'A dance cover of Chikkama, shot in a single setting.',
    videoId: 'sYdNu0PoQRo',
    style: 'Hip-Hop',
  },
];

/**
 * The Work of Art filter, in a fixed running order rather than whatever order
 * the list above happens to be in. Anything given a style not named here still
 * gets a filter — it just sorts to the end, so adding one is a data change
 * only.
 */
const STYLE_ORDER = ['Short Film', 'Choreography', 'Hip-Hop', 'Originals'];

/** Position of a style in the running order; unlisted styles sort to the end. */
export const styleRank = (style) => {
  const i = STYLE_ORDER.indexOf(style);
  return i < 0 ? STYLE_ORDER.length : i;
};

export const styles = [
  'All',
  ...[...new Set(performances.map((p) => p.style))].sort(
    (a, b) => styleRank(a) - styleRank(b)
  ),
];

/* Praise is no longer data. The three entries that used to live here were
   invented names against stock photos; the About page now shows the real
   Instagram wall (public/accolades.jpg) with Shah Rukh Khan's reply pulled
   out of it, which needs no array. */

/** The pitch, in three beats. Icon names map to lucide-react exports. */
export const threeYs = [
  {
    icon: 'MapPin',
    title: 'Your Place',
    description:
      'A dance session requires comfort — what’s better than your own home for an energetic, exciting workshop!',
  },
  {
    icon: 'Clock',
    title: 'Your Time',
    description:
      'It may feel a lot like a task if you have to follow a schedule not set by you. Find your own time, and let the classes come to you.',
  },
  {
    icon: 'Music',
    title: 'Your Music',
    description:
      'Found a new trend on Instagram and cannot wait to share it with your friends and/or followers? You can — select your trend and music to tailor classes your way.',
  },
];

/** Words that scroll across the marquee strips. Keep them short. */
export const marqueeWords = [
  'Choreography',
  'Performance',
  'Direction',
  'Stage & Screen',
];
