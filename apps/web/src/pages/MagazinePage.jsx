import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import KineticHeadline from '@/components/KineticHeadline.jsx';
import { RevealGroup, RevealItem } from '@/components/Reveal.jsx';
import { articles } from '@/data/articles';
import { rise } from '@/lib/motion';

function MagazinePage() {
  const sortedArticles = [...articles].sort(
    (a, b) => new Date(b.publishDate) - new Date(a.publishDate)
  );

  return (
    <>
      <Helmet>
        <title>Magazine | The Dance Director</title>
        <meta
          name="description"
          content="Insights, articles, and thoughts on dance, cinema, and modern choreography by Aman Adhikari."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="section-spacing">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <KineticHeadline
                  text="The *Magazine*"
                  className="text-4xl sm:text-6xl font-black leading-tight"
                />
                <p className="mt-3 text-muted-foreground text-sm tracking-wide uppercase font-semibold">
                  Insights • Cinema • Movement Direction
                </p>
              </div>

              {sortedArticles.length === 0 ? (
                <div className="text-center py-20 border border-dashed border-border rounded-2xl">
                  <p className="text-muted-foreground">No articles published yet.</p>
                </div>
              ) : (
                <RevealGroup className="grid grid-cols-1 md:grid-cols-2 gap-8" staggerChildren={0.15}>
                  {sortedArticles.map((article) => (
                    <RevealItem key={article.id} variants={rise}>
                      <Link to={`/magazine/${article.id}`} className="group block h-full">
                        <article className="h-full bg-card rounded-2xl border border-border overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-xl flex flex-col">
                          {/* Card Cover Image */}
                          <div className="aspect-[16/9] overflow-hidden bg-black relative">
                            <img
                              src={article.coverImage}
                              alt={article.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-card/85 via-transparent to-transparent" />
                          </div>

                          {/* Card Content */}
                          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center gap-4 text-xs font-semibold text-muted-foreground tracking-wide uppercase mb-3">
                                <span>{article.publishDate}</span>
                                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                <span>{article.readTime}</span>
                              </div>
                              <h3 className="text-2xl font-black group-hover:text-primary transition-colors duration-200 mb-3 line-clamp-2">
                                {article.title}
                              </h3>
                              <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-6">
                                {article.summary}
                              </p>
                            </div>
                            <span className="text-sm font-bold tracking-wide uppercase flex items-center gap-2 group-hover:text-primary transition-colors duration-200 mt-auto">
                              Read Article
                              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                            </span>
                          </div>
                        </article>
                      </Link>
                    </RevealItem>
                  ))}
                </RevealGroup>
              )}
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default MagazinePage;
