import React from 'react';

/**
 * The wall of praise: a single image of the real Instagram comments and
 * reposts, framed rather than dropped straight onto the page.
 *
 * The source (1867x1037) carries its own title band — a white-on-white
 * "ACCOLADES" and a headline in a typeface that isn't the site's — so the band
 * is cropped off and the heading is set by whoever renders this instead. The
 * collage runs y=239..985, leaving 52px of white beneath it; cropping to
 * y=187..1037 puts an equal 52px above. `object-bottom` on an aspect box that
 * much wider than the source crops exactly that band from the top, so the
 * picture is never scaled off-ratio.
 *
 * The frame matters as much as the crop: a bright panel on a near-black page
 * needs a hard edge and a gold-tinted ring, or it reads as a hole punched in
 * the section rather than a thing placed on it.
 */
function AccoladesWall() {
  return (
    <figure className="relative rounded-2xl overflow-hidden border border-border/60 ring-1 ring-primary/25 shadow-[0_40px_90px_-35px_rgba(0,0,0,0.95)]">
      <div className="w-full aspect-[1867/850] overflow-hidden">
        <img
          src="/accolades.jpg"
          alt="Instagram comments and reposts from Shah Rukh Khan, Yo Yo Honey Singh, Emiway Bantai, Harrdy Sandhu, Badshah and Raftaar praising Aman's dance covers."
          loading="lazy"
          className="block w-full h-full object-cover object-bottom"
        />
      </div>
    </figure>
  );
}

export default AccoladesWall;
