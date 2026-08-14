import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, ArrowUpRight } from 'lucide-react';
import XLogo from '@/components/XLogo.jsx';
import Reveal, { RevealGroup, RevealItem } from '@/components/Reveal.jsx';
import { site } from '@/data/site';
import { rise } from '@/lib/motion';

const socialLinks = [
  { name: 'YouTube', icon: Youtube, url: site.social.youtube },
  { name: 'Instagram', icon: Instagram, url: site.social.instagram },
  { name: 'X', icon: XLogo, url: site.social.x },
  { name: 'Facebook', icon: Facebook, url: site.social.facebook },
];

const pages = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Work of Art', path: '/work-of-art' },
  { name: 'Magazine', path: '/magazine' },
  { name: 'Register', path: '/register' },
];

/**
 * The end credits.
 *
 * The previous version was four columns of small grey text with no hierarchy —
 * technically complete, visually dead. This leads with the one action that
 * matters (the email address, set at headline size) and closes on an oversized
 * wordmark clipped by the bottom of the page, the way a title card sits at the
 * end of a film. Everything else is demoted to where it belongs.
 */
function Footer() {
  return (
    <footer className="relative overflow-hidden bg-card text-card-foreground border-t border-border">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-10">
          <div className="col-span-2 lg:col-span-5">
            <Reveal>
              <Link to="/" className="inline-block">
                <img
                  src={site.images.logo}
                  alt={`${site.name} logo`}
                  className="h-8 w-auto transition-transform duration-300 hover:scale-105"
                />
              </Link>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
                Transforming passion into performance. {site.tagline}.
              </p>

              <a
                href={`mailto:${site.contact.email}`}
                className="group mt-5 inline-flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors duration-300"
              >
                {site.contact.email}
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {site.contact.phone && (
                <a
                  href={`tel:${site.contact.phone}`}
                  className="mt-2 block text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  {site.contact.phone}
                </a>
              )}
            </Reveal>
          </div>

          <div className="lg:col-span-3">
            <Reveal>
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-muted-foreground/60">
                Pages
              </span>
            </Reveal>
            <RevealGroup className="mt-4 space-y-2.5" staggerChildren={0.05} as="ul">
              {pages.map((page) => (
                <RevealItem key={page.path} variants={rise} as="li">
                  <Link
                    to={page.path}
                    // The rule grows from the left on hover rather than simply
                    // appearing — the same easing the rest of the site uses.
                    className="group relative inline-block text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    {page.name}
                    <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-primary transition-all duration-500 ease-out group-hover:w-full" />
                  </Link>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <div className="lg:col-span-4">
            <Reveal>
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-muted-foreground/60">
                Follow
              </span>
            </Reveal>
            <RevealGroup className="mt-4 flex gap-3" staggerChildren={0.05} as="ul">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <RevealItem key={social.name} variants={rise} as="li">
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </div>
        </div>

        {/* "Privacy Policy" and "Terms of Service" used to sit here as href="#"
            — links that looked real, went nowhere, and put a dead privacy link
            next to a form asking for a phone number. Removed rather than
            faked. A real privacy page is worth adding once registrations
            actually go somewhere and there is something true to describe. */}
        <div className="mt-10 pt-6 border-t border-border/70 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Co-founder &amp; Director, {site.owner}
          </p>
        </div>
      </div>

      {/* End-credit wordmark: oversized, faded, sitting on the bottom edge.
          Decorative only — the real name is in the logo above, so this is
          hidden from screen readers rather than announced twice.

          Drawn as SVG rather than styled text because a font-size in vw can't
          know how wide the glyphs actually are: it either overflows and clips
          mid-word or leaves a ragged gap. `textLength` with `lengthAdjust`
          makes the text span the viewBox exactly, so it bleeds edge to edge at
          every viewport width. */}
      <svg
        aria-hidden="true"
        focusable="false"
        // The viewBox is cut to the cap height and the baseline sits just above
        // its floor, so the wordmark fills the box exactly: flush to the bottom
        // of the page with no dead space beneath it, and no clipped glyphs
        // either. All caps, so there are no descenders to allow for.
        viewBox="0 0 1000 70"
        preserveAspectRatio="xMidYMid meet"
        className="pointer-events-none select-none block w-full h-auto"
      >
        <text
          x="500"
          y="67"
          textAnchor="middle"
          textLength="1000"
          lengthAdjust="spacingAndGlyphs"
          className="fill-foreground/[0.05]"
          style={{ fontWeight: 900, fontSize: '92px', letterSpacing: '-0.03em' }}
        >
          {/* DANCE is picked out in the accent. It carries more opacity than
              the white around it because gold at 5% on near-black is invisible
              — matching the numbers would defeat the point of colouring it. */}
          THE <tspan className="fill-primary/25">DANCE</tspan> DIRECTOR
        </text>
      </svg>
    </footer>
  );
}

export default Footer;
