import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Marquee from '@/components/Marquee.jsx';
import Hero from '@/components/Hero.jsx';
import Footer from '@/components/Footer.jsx';
import Reveal, { RevealGroup, RevealItem } from '@/components/Reveal.jsx';
import KineticHeadline from '@/components/KineticHeadline.jsx';
import ThreeYs from '@/components/ThreeYs.jsx';
import Parallax, { ParallaxImage } from '@/components/Parallax.jsx';
import VideoCard from '@/components/VideoCard.jsx';
import VideoLightbox from '@/components/VideoLightbox.jsx';
import { site, performances, marqueeWords } from '@/data/site';
import { EASE, rise, riseBlur, slideFrom } from '@/lib/motion';

function HomePage() {
  const [playing, setPlaying] = useState(null);

  const featured = performances.slice(0, 3);

  return (
    <>
      <Helmet>
        <title>The Dance Director | Aman Adhikari, Choreographer in Delhi NCR</title>
        <meta
          name="description"
          content="Dance films, choreography and movement direction by Aman Adhikari. Watch his work and enquire about private dance coaching in South Delhi-NCR."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <Hero />

          <Marquee words={marqueeWords} speed={46} />

          {/* ---------------------------------------------------------------
              One quote, set as a pull quote rather than a card. The wall it
              came off lives on the About page; here it is just the line.
              --------------------------------------------------------------- */}
          <section
            id="kind-words"
            className="relative py-20 md:py-28 bg-[#262626] border-y border-border/60 overflow-hidden mt-12 md:mt-16"
          >
            {/* 3D Parallax Background HTML Tweet Watermark */}
            <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
              <Parallax distance={-30} className="w-screen px-8 md:px-12 text-left">
                <div className="relative opacity-[0.05] sm:opacity-[0.07] mix-blend-screen font-sans antialiased filter blur-[1.5px] max-w-[1200px] mx-auto">
                  {/* Line 1: Name, Verified Badge, Username, and Time */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-white text-lg sm:text-2xl leading-none">Shah Rukh Khan</span>
                    {/* Verified Badge SVG */}
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-primary fill-current flex-shrink-0" aria-hidden="true">
                      <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.99-3.818-3.99-.48 0-.94.1-1.348.27C14.825 2.515 13.512 1.5 12 1.5s-2.825 1.015-3.422 2.28c-.406-.17-.867-.27-1.348-.27-2.108 0-3.818 1.78-3.818 3.99 0 .495.084.965.238 1.4-1.273.65-2.148 2.02-2.148 3.6 0 1.58.875 2.95 2.148 3.6-.154.435-.238.905-.238 1.4 0 2.21 1.71 3.99 3.818 3.99.48 0 .94-.1 1.348-.27.597 1.265 1.91 2.28 3.422 2.28s2.825-1.25 3.422-2.28c.406.17.867.27 1.348.27 2.108 0 3.818-1.78 3.818-3.99 0-.495-.084-.965-.238-1.4 1.273-.65 2.148-2.02 2.148-3.6zm-12.72 3.29l-3.29-3.29 1.41-1.42 1.88 1.88 4.79-4.8 1.41 1.41-6.2 6.22z" />
                    </svg>
                    <span className="text-white/40 text-sm sm:text-2xl">@iamsrk · 16h</span>
                  </div>
                  
                  {/* Line 2: Tweet Body */}
                  <p className="mt-3 text-3xl sm:text-5xl md:text-6xl font-black leading-tight text-white tracking-tight">
                    Thank u my man&hellip; May u always remain this happy. Love the energy &amp; performance.
                  </p>
                </div>
              </Parallax>
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <Parallax distance={25}>
                <Reveal variants={riseBlur}>
                  <blockquote>
                    <p className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug text-balance mx-auto text-white/95">
                      <span className="text-primary">&ldquo;</span>
                      Thank u my man&hellip; May u always remain this happy. Love
                      the energy &amp; performance.
                      <span className="text-primary">&rdquo;</span>
                    </p>

                    <footer className="mt-8 flex items-center justify-center gap-3">
                      <img
                        src="/srk-avatar.jpg"
                        alt=""
                        loading="lazy"
                        className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20"
                      />
                      <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                        Shah Rukh Khan
                      </span>
                    </footer>
                  </blockquote>
                </Reveal>
              </Parallax>
            </div>
          </section>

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
          <section className="py-16 md:py-24 bg-card/40 border-y border-border/60">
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
          <section className="pt-20 pb-12 md:pt-28 md:pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <ThreeYs />
            </div>
          </section>

          {/* ---------------------------------------------------------------
              Closing call to action.
              --------------------------------------------------------------- */}
          <section className="relative pt-20 pb-20 md:pt-28 md:pb-28 overflow-hidden border-t border-border/60">
            <div className="absolute inset-0 z-0 opacity-25">
              <ParallaxImage src={site.images.hero} alt="" distance={50} />
              <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              {/* One line, always. Stepped sizes broke it across two lines at
                  both phone and desktop widths — only tablets happened to fit —
                  so the size is fluid instead and wrapping is off: it scales
                  with the viewport rather than jumping between breakpoints. */}
              <KineticHeadline
                as="h2"
                text="Your *dance* is your *cinema*."
                className="text-[clamp(1.25rem,6.5vw,5rem)] font-black leading-tight whitespace-nowrap"
              />

              <Reveal delay={0.3}>
                <Link to="/register" className="inline-block mt-10">
                  <Button
                    size="lg"
                    className="group bg-primary text-black hover:bg-primary/90 px-10 py-7 text-base font-bold tracking-wide active:scale-[0.98] transition-all duration-300"
                  >
                    BOOK AN APPOINTMENT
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
