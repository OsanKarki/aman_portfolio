import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import Marquee from '@/components/Marquee.jsx';
import Reveal, { RevealGroup } from '@/components/Reveal.jsx';
import KineticHeadline from '@/components/KineticHeadline.jsx';
import { ParallaxImage } from '@/components/Parallax.jsx';
import VideoCard from '@/components/VideoCard.jsx';
import VideoLightbox from '@/components/VideoLightbox.jsx';
import { site, performances, styles, marqueeWords } from '@/data/site';
import { EASE } from '@/lib/motion';

function WorkOfArtPage() {
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(null);
  const [filter, setFilter] = useState('All');

  const shown =
    filter === 'All' ? performances : performances.filter((p) => p.style === filter);

  return (
    <>
      <Helmet>
        <title>Work of Art - The Dance Director</title>
        <meta
          name="description"
          content="Explore our portfolio of dance performances and choreography. From God's Plan to Ramuloo Ramulaa, witness artistry in motion."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          {/* Short hero — this page is about the grid, so the banner earns
              only enough height to set the tone before the work appears. */}
          {/* Kept deliberately short — this page is about the grid, so the
              banner earns only enough height to set the tone. The crop below is
              anchored on the subject's face so the shallower band still frames
              him rather than slicing through. */}
          <section className="relative -mt-20 min-h-[40vh] flex items-center pt-28 pb-12 overflow-hidden grain">
            <div className="absolute inset-0 z-0">
              <ParallaxImage
                src={site.images.hero}
                alt=""
                // Small drift on purpose: at 30px the crop moved enough while
                // scrolling to clip the top of his head.
                distance={16}
                // The subject sits about 44% across and 42% down in the source,
                // so the band is centred there. In a shorter banner the visible
                // slice is narrower, which makes this anchor matter more, not
                // less — off by ten points and his head leaves the frame.
                imgClassName="object-[44%_42%]"
              />
              {/* Dark at the top so the header clears it, dark at the bottom so
                  it hands off to the page, and lighter through the middle where
                  the photo is worth seeing. */}
              <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/55 to-background" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                  The portfolio
                </span>
              </Reveal>

              <KineticHeadline
                text="WORK OF *ART*"
                className="mt-5 text-5xl sm:text-6xl md:text-7xl font-black"
              />

              <Reveal delay={0.25}>
                <p className="mt-6 text-lg text-muted-foreground mx-auto">
                  Choreography built for the camera and the stage. Pick one and press play.
                </p>
              </Reveal>
            </div>
          </section>

          {/* Top padding matters here: with the banner shortened there was only
              ~18px between its lower edge and the chip row, which read as the
              chips being stuck to the image rather than heading the grid. */}
          <section className="pt-14 md:pt-16 pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Filter. The pill slides between styles rather than
                  redrawing, which keeps the change legible. */}
              {/* Six chips wrap onto three ragged lines on a phone. Below md
                  they become one swipeable row instead — bleeding to the screen
                  edges so it's visually obvious there's more to scroll — and
                  return to a centred wrap once there's room. */}
              <Reveal className="flex md:flex-wrap md:justify-center gap-2 mb-14 overflow-x-auto md:overflow-visible no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
                {styles.map((style) => {
                  const active = filter === style;
                  return (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setFilter(style)}
                      aria-pressed={active}
                      className={`relative shrink-0 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.15em] transition-colors duration-300 ${
                        active ? 'text-black' : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="filter-pill"
                          className="absolute inset-0 rounded-full bg-primary"
                          transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
                        />
                      )}
                      <span className="relative z-10">{style}</span>
                    </button>
                  );
                })}
              </Reveal>

              {/* `key={filter}` remounts the group so the stagger replays on
                  every filter change — the grid re-deals itself like cards. */}
              <AnimatePresence mode="wait">
                <RevealGroup
                  key={filter}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  staggerChildren={0.09}
                >
                  {shown.map((video) => (
                    <VideoCard key={video.videoId} {...video} onPlay={setPlaying} />
                  ))}
                </RevealGroup>
              </AnimatePresence>
            </div>
          </section>

          <Marquee words={marqueeWords} speed={50} reverse />

          <section className="section-spacing">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <KineticHeadline
                as="h2"
                text="Want a piece made for *you*?"
                className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight"
              />

              <Reveal delay={0.2}>
                <p className="mt-6 text-lg text-muted-foreground mx-auto">
                  Choreography for productions, showcases and private events — or a
                  workshop for you and your crew.
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <Link to="/register" className="inline-block mt-9">
                  <Button
                    size="lg"
                    className="group bg-primary text-black hover:bg-primary/90 px-9 py-6 text-base font-bold tracking-wide active:scale-[0.98] transition-all duration-300"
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

export default WorkOfArtPage;
