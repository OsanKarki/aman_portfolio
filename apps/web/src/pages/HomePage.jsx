import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin, Clock, Music } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Hero from '@/components/Hero.jsx';
import Footer from '@/components/Footer.jsx';
import Marquee from '@/components/Marquee.jsx';
import Reveal, { RevealGroup, RevealItem } from '@/components/Reveal.jsx';
import KineticHeadline from '@/components/KineticHeadline.jsx';
import Parallax, { ParallaxImage } from '@/components/Parallax.jsx';
import VideoCard from '@/components/VideoCard.jsx';
import VideoLightbox from '@/components/VideoLightbox.jsx';
import { site, performances, testimonials, threeYs, marqueeWords } from '@/data/site';
import { EASE, rise, riseBlur, slideFrom } from '@/lib/motion';

const icons = { MapPin, Clock, Music };

function HomePage() {
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(null);

  const featured = performances.slice(0, 3);
  const quote = testimonials[0];

  return (
    <>
      <Helmet>
        <title>The Dance Director - Your Dance is Your Cinema</title>
        <meta
          name="description"
          content="Transform your passion into performance with The Dance Director. Professional choreography and dance direction services."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <Hero />

          <Marquee words={marqueeWords} speed={46} />

          {/* ---------------------------------------------------------------
              Statement. One idea, given room to breathe.
              --------------------------------------------------------------- */}
          <section className="section-spacing">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <Reveal variants={slideFrom('left')} className="lg:col-span-5">
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                    <ParallaxImage
                      src={site.images.portrait}
                      alt={`${site.owner}, ${site.role}`}
                      distance={40}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                </Reveal>

                <div className="lg:col-span-7">
                  <Reveal variants={rise}>
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                      The approach
                    </span>
                  </Reveal>

                  <KineticHeadline
                    as="h2"
                    text="Movement, directed like *film*."
                    className="mt-5 text-3xl sm:text-4xl md:text-5xl font-black leading-tight"
                  />

                  <Reveal variants={rise} delay={0.15}>
                    <p className="mt-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
                      Every routine is built the way a scene is built — a frame, a
                      rhythm, a story that lands. {site.owner} has spent over a decade
                      turning choreography into something an audience remembers, from
                      Bollywood productions to international stages.
                    </p>
                  </Reveal>

                  <Reveal variants={rise} delay={0.25}>
                    <p className="mt-5 text-lg font-semibold italic text-primary">
                      &ldquo;{site.motto}&rdquo;
                    </p>
                  </Reveal>

                  <Reveal variants={rise} delay={0.35}>
                    <Link
                      to="/about"
                      className="group inline-flex items-center gap-2 mt-8 text-sm font-bold uppercase tracking-[0.18em] text-foreground hover:text-primary transition-colors duration-200"
                    >
                      Read the full story
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </Link>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>

          {/* ---------------------------------------------------------------
              Featured work. Three pieces, then a door to the rest.
              --------------------------------------------------------------- */}
          <section className="section-spacing bg-card/40 border-y border-border/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
                <div>
                  <Reveal>
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                      Selected work
                    </span>
                  </Reveal>
                  <KineticHeadline
                    as="h2"
                    text="Work of *Art*"
                    className="mt-4 text-4xl sm:text-5xl font-black"
                  />
                </div>

                <Reveal delay={0.2}>
                  <Link
                    to="/work-of-art"
                    className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    All performances
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </Link>
                </Reveal>
              </div>

              <RevealGroup
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                staggerChildren={0.12}
              >
                {featured.map((video) => (
                  <VideoCard key={video.videoId} {...video} onPlay={setPlaying} />
                ))}
              </RevealGroup>
            </div>
          </section>

          {/* ---------------------------------------------------------------
              The Three Y's — the actual pitch.
              --------------------------------------------------------------- */}
          <section className="section-spacing">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

              <RevealGroup
                className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8"
                staggerChildren={0.14}
              >
                {threeYs.map((item, index) => {
                  const Icon = icons[item.icon];
                  return (
                    <RevealItem
                      key={item.title}
                      variants={riseBlur}
                      className="group text-center px-2"
                    >
                      {/* The old marker was a faint outlined square that read as
                          decoration and got skipped. This is the reverse: a
                          solid accent disc, which against a near-black page is
                          the highest-contrast thing on screen and pulls the eye
                          straight to it. */}
                      <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                        {/* Radar ping — the part that works without a hover.
                            Staggered so the three fire in sequence rather than
                            in unison, which reads as a rhythm instead of a
                            flash. Purely decorative. */}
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

                        {/* Springy arrival: the disc overshoots slightly and
                            settles as it scrolls into view, so the eye is
                            caught the first time the section is seen. */}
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
                          // Only the shadow animates via CSS here: framer-motion
                          // owns this element's `transform` for the entrance
                          // spring, and an inline transform beats a utility
                          // class — so a `group-hover:scale` here would be
                          // silently ignored. The hover growth lives on the
                          // icon inside instead.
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
          </section>

          {/* ---------------------------------------------------------------
              One testimonial, set as a pull quote rather than a card.
              --------------------------------------------------------------- */}
          <section className="section-spacing bg-card/40 border-y border-border/60 overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <Parallax distance={30}>
                <Reveal variants={riseBlur}>
                  <p className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug text-balance mx-auto">
                    <span className="text-primary">&ldquo;</span>
                    {quote.comment}
                    <span className="text-primary">&rdquo;</span>
                  </p>
                </Reveal>

                <Reveal delay={0.2}>
                  <div className="mt-8 flex items-center justify-center gap-3">
                    <img
                      src={quote.image}
                      alt=""
                      loading="lazy"
                      className="w-11 h-11 rounded-full object-cover"
                    />
                    <div className="text-left">
                      <p className="text-sm font-semibold">{quote.author}</p>
                      <p className="text-xs text-muted-foreground">{quote.role}</p>
                    </div>
                  </div>
                </Reveal>
              </Parallax>
            </div>
          </section>

          {/* ---------------------------------------------------------------
              Closing call to action.
              --------------------------------------------------------------- */}
          <section className="relative section-spacing overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-25">
              <ParallaxImage src={site.images.hero} alt="" distance={50} />
              <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <KineticHeadline
                as="h2"
                text="Your dance is your *cinema*."
                className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight"
              />

              <Reveal delay={0.2}>
                <p className="mt-6 text-lg text-muted-foreground mx-auto">
                  Studio sessions, workshops and choreography for stage and screen.
                  Tell us what you want to make.
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <Link to="/register" className="inline-block mt-10">
                  <Button
                    size="lg"
                    className="group bg-primary text-black hover:bg-primary/90 px-10 py-7 text-base font-bold tracking-wide active:scale-[0.98] transition-all duration-300"
                  >
                    BOOK A CLASS
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </Link>
              </Reveal>
            </div>
          </section>
        </main>

        <Footer />
      </div>

      <VideoLightbox video={playing} onClose={() => setPlaying(null)} />
    </>
  );
}

export default HomePage;
