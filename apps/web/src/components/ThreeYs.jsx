import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Clock, Music } from 'lucide-react';
import Reveal, { RevealGroup, RevealItem } from '@/components/Reveal.jsx';
import KineticHeadline from '@/components/KineticHeadline.jsx';
import { threeYs } from '@/data/site';
import { riseBlur } from '@/lib/motion';

const icons = { MapPin, Clock, Music };

/**
 * The pitch, in three beats — the home page's argument for booking, repeated
 * under the register form where it answers the last hesitation before someone
 * submits.
 *
 * `heading` is optional so the register page can drop the "How it works"
 * kicker and headline: by that point the visitor has already decided, and a
 * second big title there would compete with the form.
 */
function ThreeYs({ heading = true, className = '' }) {
  const reduced = useReducedMotion();

  return (
    <div className={className}>
      {heading && (
        <div className="text-center mb-16">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              How it works
            </span>
          </Reveal>
          <KineticHeadline
            as="h2"
            text="The Three *Y’s*"
            className="mt-4 text-4xl sm:text-5xl font-black"
          />
        </div>
      )}

      <RevealGroup
        className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8"
        staggerChildren={0.14}
      >
        {threeYs.map((item, index) => {
          const Icon = icons[item.icon];
          return (
            <RevealItem key={item.title} variants={riseBlur} className="group text-center px-2">
              {/* The old marker was a faint outlined square that read as
                  decoration and got skipped. This is the reverse: a solid
                  accent disc, which against a near-black page is the
                  highest-contrast thing on screen and pulls the eye straight
                  to it. */}
              <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                {/* Radar ping — the part that works without a hover. Staggered
                    so the three fire in sequence rather than in unison, which
                    reads as a rhythm instead of a flash. Purely decorative. */}
                {!reduced && (
                  <span
                    aria-hidden="true"
                    style={{ animationDelay: `${index * 1.2}s` }}
                    className="icon-ping absolute w-16 h-16 rounded-full bg-primary/40"
                  />
                )}

                {/* Ring that pushes outward on hover. */}
                <span
                  aria-hidden="true"
                  className="absolute w-16 h-16 rounded-full border border-primary/40 transition-all duration-700 ease-out group-hover:w-24 group-hover:h-24 group-hover:border-primary/0"
                />

                {/* Springy arrival: the disc overshoots slightly and settles as
                    it scrolls into view, so the eye is caught the first time
                    the section is seen. */}
                <motion.span
                  variants={
                    reduced
                      ? undefined
                      : {
                          hidden: { scale: 0.4, opacity: 0 },
                          visible: {
                            scale: 1,
                            opacity: 1,
                            transition: { type: 'spring', stiffness: 240, damping: 12 },
                          },
                        }
                  }
                  // Only the shadow animates via CSS here: framer-motion owns
                  // this element's `transform` for the entrance spring, and an
                  // inline transform beats a utility class — so a
                  // `group-hover:scale` here would be silently ignored. The
                  // hover growth lives on the icon inside instead.
                  className="relative w-16 h-16 rounded-full bg-primary shadow-[0_0_36px_-6px_hsl(var(--primary)/0.65)] flex items-center justify-center transition-shadow duration-500 ease-out group-hover:shadow-[0_0_54px_-4px_hsl(var(--primary)/0.85)]"
                >
                  {Icon ? (
                    <Icon className="h-7 w-7 text-black transition-transform duration-500 ease-out group-hover:scale-125 group-hover:-rotate-6" />
                  ) : null}
                </motion.span>
              </div>

              <h3 className="mt-5 text-2xl font-bold transition-colors duration-300 group-hover:text-primary">
                {item.title}
              </h3>
              <p className="mt-3 text-muted-foreground leading-relaxed mx-auto">
                {item.description}
              </p>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </div>
  );
}

export default ThreeYs;
