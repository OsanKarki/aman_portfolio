import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, ArrowRight, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import Marquee from '@/components/Marquee.jsx';
import XLogo from '@/components/XLogo.jsx';
import Reveal from '@/components/Reveal.jsx';
import AccoladesWall from '@/components/AccoladesWall.jsx';
import KineticHeadline from '@/components/KineticHeadline.jsx';
import Parallax, { ParallaxImage } from '@/components/Parallax.jsx';
import { site, marqueeWords } from '@/data/site';
import { rise, riseBlur } from '@/lib/motion';

const socialLinks = [
  { name: 'YouTube', icon: Youtube, url: site.social.youtube },
  { name: 'Instagram', icon: Instagram, url: site.social.instagram },
  { name: 'X', icon: XLogo, url: site.social.x },
  { name: 'Facebook', icon: Facebook, url: site.social.facebook },
];

function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Aman Adhikari - The Dance Director</title>
        <meta
          name="description"
          content="Meet Aman Adhikari, co-founder and director. Passionate about choreography and dance direction."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="relative -mt-20 pt-36 pb-16 lg:pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                {/* The portrait holds its position while the story scrolls
                    past it — his face stays with you through the whole read. */}
                <div className="lg:col-span-5">
                  <Reveal className="lg:sticky lg:top-28">
                    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                      <ParallaxImage
                        src={site.images.portrait}
                        alt={site.owner}
                        distance={30}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                      <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                        <p className="text-xs uppercase tracking-[0.28em] text-primary">
                          {site.role}
                        </p>
                        <p className="mt-2 text-2xl font-black">{site.owner}</p>
                      </div>
                    </div>
                  </Reveal>
                </div>

                <div className="lg:col-span-7 lg:pt-6">
                  <Reveal>
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                      The journey
                    </span>
                  </Reveal>

                  <KineticHeadline
                    text="The *Vision* Behind The *Lens*"
                    className="mt-5 text-5xl sm:text-6xl font-black"
                  />

                  <div className="mt-12 space-y-8">
                    <Reveal variants={riseBlur}>
                      <p className="text-xl sm:text-2xl font-bold text-white leading-relaxed">
                        Every routine is built the way a scene is built — a frame, a rhythm, a story that lands.
                      </p>
                    </Reveal>

                    <Reveal variants={riseBlur} delay={0.1}>
                      <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                        Founded by Aman Adhikari, The Dance Director was built on a single premise: Dance is not just movement; it is cinema.
                      </p>
                    </Reveal>

                    <Reveal variants={riseBlur} delay={0.15}>
                      <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                        With over a decade of experience spanning Bollywood productions, cinematic short films (God's Plan, Chikiri Chikiri), and international stages, Aman bridges the gap between raw choreographic energy and film direction.
                      </p>
                    </Reveal>

                    <Reveal variants={riseBlur} delay={0.2}>
                      <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                        Whether directing choreography for a camera crew, consulting performing artists on their visual identity, or providing exclusive private coaching for discerning clients in Delhi, The Dance Director delivers authority, precision, and artistry.
                      </p>
                    </Reveal>

                    <Reveal variants={riseBlur} delay={0.25}>
                      <p className="text-2xl sm:text-3xl font-bold italic text-primary leading-snug pt-4">
                        &ldquo;{site.motto}&rdquo;
                      </p>
                    </Reveal>

                    <Reveal variants={rise}>
                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <a href={`mailto:${site.contact.email}`}>
                          <Button
                            size="lg"
                            className="group bg-primary text-black hover:bg-primary/90 px-7 py-6 font-bold tracking-wide active:scale-[0.98] transition-all duration-300"
                          >
                            <Mail className="mr-2 h-4 w-4" />
                            EMAIL ME
                          </Button>
                        </a>

                        <div className="flex gap-3">
                          {socialLinks.map((social) => {
                            const Icon = social.icon;
                            return (
                              <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.name}
                                className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:-translate-y-1 transition-all duration-300"
                              >
                                <Icon className="h-5 w-5" />
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <Marquee words={marqueeWords} speed={48} />

          <section className="section-spacing bg-card/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-14">
                <KineticHeadline
                  as="h2"
                  text="Accolades &amp; *Testimonials*"
                  className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black"
                />
              </div>

              <Parallax distance={30}>
                <Reveal variants={riseBlur}>
                  <AccoladesWall />
                </Reveal>
              </Parallax>
            </div>
          </section>

          <section className="section-spacing">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <KineticHeadline
                as="h2"
                text="Let&rsquo;s make something *together*."
                className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight"
              />
              <Reveal delay={0.25}>
                <Link to="/register" className="inline-block mt-9">
                  <Button
                    size="lg"
                    className="group bg-primary text-black hover:bg-primary/90 px-9 py-6 text-base font-bold tracking-wide active:scale-[0.98] transition-all duration-300"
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
    </>
  );
}

export default AboutPage;
