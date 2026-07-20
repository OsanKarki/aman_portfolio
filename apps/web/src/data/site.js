/**
 * Every piece of editable content on the site lives here.
 *
 * This is the file to open when the real videos, photos, testimonials and
 * contact details are ready — nothing else needs to change. Each entry says
 * what it expects.
 *
 * PLACEHOLDER WARNING: the video IDs and testimonials below are stand-ins from
 * the original export. They are NOT real performances or real quotes. Replace
 * them before this site goes anywhere near the public.
 */

export const site = {
  name: 'The Dance Director',
  tagline: 'Your dance is your cinema',
  owner: 'Aman Adhikari',
  role: 'Artist, Creator, The Dance Director',
  motto: 'Practice to learn, dance to grow.',

  contact: {
    email: 'thedancedirector@gmail.com',
    // TODO: real number. Left blank rather than inventing one.
    phone: '',
  },

  social: {
    youtube: 'https://www.youtube.com/@AmanAdhikariDance',
    // TODO: real handles. These still point at the bare sites.
    instagram: 'https://instagram.com',
    twitter: 'https://twitter.com',
    facebook: 'https://facebook.com',
  },

  images: {
    logo: 'https://horizons-cdn.hostinger.com/ad3b9746-08f1-49cf-b1f2-1dd6d82ec448/7f2c4065aa8a859d6d6b8c8342fde312.png',
    hero: 'https://horizons-cdn.hostinger.com/ad3b9746-08f1-49cf-b1f2-1dd6d82ec448/1233333333333333333333333333-YuQPS.png',
    portrait: 'https://horizons-cdn.hostinger.com/ad3b9746-08f1-49cf-b1f2-1dd6d82ec448/poster-2-Uu20X.jpeg',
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
  heroVideoFile: null,
};

/**
 * Performances shown on Work of Art and (the first three) on the home page.
 * `videoId` is the part of a YouTube URL after `v=`.
 * Thumbnails are pulled from YouTube automatically — no image needed.
 *
 * These are real uploads from youtube.com/@AmanAdhikariDance. To add another,
 * copy the id out of the video's URL and follow the shape below. The
 * descriptions are plain summaries — rewrite them in Aman's own voice when
 * there's time; nothing here should claim more than the video shows.
 */
export const performances = [
  {
    title: "God's Plan",
    description: 'A short film — choreography, story and camera built as one piece.',
    videoId: 'UzrMmbtS89I',
    style: 'Short Film',
  },
  {
    title: 'Chikiri Chikiri',
    description: 'Choreography to the track from Peddi, shot handheld in a single setting.',
    videoId: '2eVTpqXHXcA',
    style: 'Bollywood',
  },
  {
    title: 'I Just Might',
    description: 'Hip-hop routine set to Bruno Mars, built around a hard-hitting hook step.',
    videoId: 'soWfUE98pgI',
    style: 'Hip-Hop',
  },
  {
    title: 'Premika Ne Pyaar Se',
    description: 'Original choreography — soft footwork, close framing, one continuous take.',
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
    description: 'Fresh choreography and hook step for one of the year’s biggest tracks.',
    videoId: 'IHWrgCGBCm8',
    style: 'Bollywood',
  },
  {
    title: 'Chahiye',
    description: 'An Aman Adhikari original — written, performed and shot in-house.',
    videoId: 'cTo1EiwASvU',
    style: 'Originals',
  },
  {
    title: 'Khajana',
    description: 'The first Aman Adhikari original, made at Studio Amsdance.',
    videoId: 'ocRpBPo9fVw',
    style: 'Originals',
  },
];

/** Derived from the list above — used by the Work of Art filter. */
export const styles = ['All', ...new Set(performances.map((p) => p.style))];

export const testimonials = [
  {
    comment: "Aman's choreography brings stories to life. His vision is unmatched in the industry.",
    author: 'Priya Sharma',
    role: 'Bollywood Actress',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
  },
  {
    comment: 'Working with The Dance Director transformed my performance. Pure artistry.',
    author: 'Vikram Malhotra',
    role: 'Film Director',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
  },
  {
    comment: 'Every movement tells a story. Aman is a true master of his craft.',
    author: 'Ananya Kapoor',
    role: 'Choreographer',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
  },
];

/** The pitch, in three beats. Icon names map to lucide-react exports. */
export const threeYs = [
  {
    icon: 'MapPin',
    title: 'Your Place',
    description:
      'Train in our state-of-the-art studios or bring us to your venue. We adapt to your location needs.',
  },
  {
    icon: 'Clock',
    title: 'Your Time',
    description:
      'Flexible scheduling to fit your busy life. Weekend workshops, evening classes, or intensive programs.',
  },
  {
    icon: 'Music',
    title: 'Your Music',
    description:
      'From Bollywood to hip-hop, classical to contemporary. We choreograph to the music that moves you.',
  },
];

/** Words that scroll across the marquee strips. Keep them short. */
export const marqueeWords = [
  'Choreography',
  'Performance',
  'Direction',
  'Workshops',
  'Stage & Screen',
];
