import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import Reveal from '@/components/Reveal.jsx';
import KineticHeadline from '@/components/KineticHeadline.jsx';
import { site } from '@/data/site';

/**
 * Anything that isn't one of the four real routes.
 *
 * Before this existed a mistyped or stale URL rendered literally nothing — the
 * header and footer live inside each page, so an unmatched route left a blank
 * screen with no navigation and no way back.
 *
 * `noindex` because a search engine that finds this path should drop it rather
 * than index an empty page under the site's name.
 */
function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page not found — {site.name}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 flex items-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Cut from the final edit
              </span>
            </Reveal>

            <KineticHeadline
              as="h1"
              text="This page doesn&rsquo;t *exist*."
              className="mt-5 text-4xl sm:text-5xl md:text-6xl font-black leading-tight"
            />

            <Reveal delay={0.2}>
              <p className="mt-6 text-lg text-muted-foreground mx-auto">
                The link may be out of date, or the address mistyped. Everything
                worth seeing is still one click away.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link to="/">
                  <Button
                    size="lg"
                    className="group bg-primary text-black hover:bg-primary/90 px-9 py-6 text-base font-bold tracking-wide active:scale-[0.98] transition-all duration-300"
                  >
                    BACK TO HOME
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link to="/work-of-art">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white/25 hover:bg-white/10 hover:border-white/60 px-9 py-6 text-base font-bold tracking-wide active:scale-[0.98] transition-all duration-300"
                  >
                    SEE THE WORK
                  </Button>
                </Link>
              </div>
            </Reveal>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default NotFoundPage;
