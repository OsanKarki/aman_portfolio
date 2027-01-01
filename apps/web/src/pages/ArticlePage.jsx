import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import Reveal from '@/components/Reveal.jsx';
import { articles } from '@/data/articles';
import { site } from '@/data/site';

function ArticlePage() {
  const { id } = useParams();
  const article = articles.find((a) => a.id === id);

  if (!article) {
    return <Navigate to="/magazine" replace />;
  }

  // Lets Google show the article with its author, date and image.
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.summary,
    image: `${site.url}${article.coverImage}`,
    datePublished: article.publishedOn,
    author: { '@type': 'Person', name: article.author, url: `${site.url}/about` },
    mainEntityOfPage: `${site.url}/magazine/${article.id}`,
  };

  return (
    <>
      <Helmet>
        <title>{article.title} | The Dance Director Magazine</title>
        <meta name="description" content={article.summary} />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <article className="pb-24">
            {/* Header Image Section */}
            <div className="relative w-full h-[55vh] min-h-[350px] bg-black">
              <img
                src={article.coverImage}
                alt={article.title}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
            </div>

            {/* Reader Container */}
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
              {/* Back Link */}
              <Reveal>
                <Link
                  to="/magazine"
                  className="inline-flex items-center gap-2 text-sm font-bold tracking-wide uppercase text-muted-foreground hover:text-primary transition-colors duration-200 mb-8"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Magazine
                </Link>
              </Reveal>

              {/* Article Header */}
              <Reveal delay={0.1}>
                <div className="mb-10">
                  <div className="flex items-center gap-4 text-xs font-bold text-primary tracking-widest uppercase mb-4">
                    <span>{article.publishDate}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>{article.readTime}</span>
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-black leading-tight tracking-tight mb-4 text-balance">
                    {article.title}
                  </h1>
                  <div className="text-muted-foreground text-sm font-medium">
                    By <span className="text-foreground font-semibold">{article.author}</span>
                  </div>
                </div>
              </Reveal>

              <hr className="border-border/60 mb-10" />

              {/* Article Content */}
              <Reveal delay={0.2}>
                <div className="prose prose-invert max-w-none text-foreground/90 leading-relaxed text-base sm:text-lg space-y-6">
                  {article.content.map((paragraph, index) => (
                    <p key={index} className="first-of-type:text-lg first-of-type:font-medium first-of-type:text-foreground">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>
            </div>
          </article>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default ArticlePage;
