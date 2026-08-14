# Magazine & Register Page Updates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rename "Inquiry" to "Registration" on the Register page, add the "Magazine" tab to navigation, and implement a data-driven blog (/magazine and /magazine/:id) displaying Aman Adhikari's first article.

**Architecture:** Use a dynamic dataset file to feed `/magazine` and `/magazine/:id` pages, utilizing standard React Router parameter binding, Framer Motion transitions, and React Helmet for SEO.

**Tech Stack:** React 18, React Router DOM v7, Tailwind CSS, Lucide React, Framer Motion, React Helmet.

## Global Constraints

* Keep lines short in markdown files.
* Do not leave any unused imports, variables, or functions that trigger eslint errors.
* Build and lint checks must pass on every commit.

---

### Task 1: Asset Placement & Article Data Model

**Files:**
* Create: `apps/web/src/data/articles.js`
* Copy: `/Users/rosesaver/.gemini/antigravity-cli/brain/17fe44f7-9a7a-463e-ac32-d41437de1587/digital_canvas_1786703095821.jpg` to `apps/web/public/magazine/digital-canvas.jpg`

**Interfaces:**
* Produces: `export const articles` (array of article objects) in `src/data/articles.js`.

- [ ] **Step 1: Ensure target directory exists and copy the generated cover photo**
  
  Run command to copy the generated cover image to the public path:
  `mkdir -p apps/web/public/magazine && cp /Users/rosesaver/.gemini/antigravity-cli/brain/17fe44f7-9a7a-463e-ac32-d41437de1587/digital_canvas_1786703095821.jpg apps/web/public/magazine/digital-canvas.jpg`

- [ ] **Step 2: Create the articles dataset file**

  Write to `apps/web/src/data/articles.js` with the following content:
  ```javascript
  export const articles = [
    {
      id: 'the-digital-canvas',
      title: 'The Digital Canvas: Rethinking YouTube and the Dancer’s Dilemma',
      author: 'Aman Adhikari',
      publishDate: 'August 14, 2026',
      readTime: '3 min read',
      summary: 'Dancers lose years of revenue to copyright claims. Here is why we must transition from looking at YouTube as a payroll department to treating it as a global cinematic portfolio.',
      coverImage: '/magazine/digital-canvas.jpg',
      content: [
        "Let’s be honest—I have lost years of revenue to copyright claims.",
        "I know the exact sting of that notification. You spend countless hours in the studio sweating over the choreography. You meticulously plan the lighting, the angles, and the frame to ensure your movement is directed like true cinema. You upload the video, watch it garner thousands—sometimes millions—of views, only to look at your dashboard and see that the revenue is zero.",
        "It is a shared heartbreak across our entire community. We pour our souls into creating a visual masterpiece, only to be told that our contribution is financially worthless simply because we do not own the audio track.",
        "The corporate argument is always: “You don’t own the music.” That is a legal fact, and it must be respected. However, it completely ignores the artistic reality. First, how can dance exist without music? They are twin flames; one physically manifests the emotion of the other. More importantly, the music industry needs to ask itself a very uncomfortable question: Who would consume so much of your music if not for the dancers? Dancers are the undisputed visual marketing engines of the modern music industry. We breathe second lives into forgotten songs and propel new releases into absolute virality. The relationship is entirely symbiotic. The music fuels the dance, but the dance immortalizes the music. Because of this, platforms like YouTube profoundly failed us by not finding a common ground. There absolutely needs to be a revenue-sharing model that acknowledges this symbiosis—a system where the audio creator and the visual director split the ad revenue fairly.",
        "For a long time, the lack of this middle ground felt exhausting. But through this friction, my entire perspective shifted.",
        "I have learned that YouTube, at least for dancers, may not be the place for revenue generation, rather for a professional portfolio.",
        "When you stop looking at YouTube as a payroll department and start treating it as a global exhibition of your craft, the entire game changes. We need to stop dancing for algorithmic pennies and start using these platforms exactly for what they are: the greatest free distribution networks in the world.",
        "If your guiding philosophy is “Your dance is your cinema,” then YouTube is simply your theater. It is where you broadcast your directorial vision.",
        "The true monetization in the dance world doesn't happen in the AdSense dashboard. It happens when a commercial producer sees your framing, understands your pacing, and hires you to direct movement for a massive ad campaign. It happens when a high-net-worth client sees the cinematic standard of your work and books an exclusive, tailor-made movement coaching session in the sanctuary of their own home. Real monetization is built on the authority you establish, not the ads that play before your video.",
        "We will keep moving. We will keep elevating the music. But we must stop waiting for a broken system to validate our worth. Build your craft, direct your movement, and use these platforms as the ultimate cinematic portfolio to command the respect—and the true revenue—you deserve off-screen."
      ]
    }
  ];
  ```

- [ ] **Step 3: Verify workspace builds successfully**
  
  Run `npm run build` in `apps/web/` directory.

- [ ] **Step 4: Commit the data model and cover image**

  Run:
  `git add apps/web/public/magazine/digital-canvas.jpg apps/web/src/data/articles.js && git commit -m "feat: add magazine data model and cover asset"`

---

### Task 2: Update Register Page Wording

**Files:**
* Modify: `apps/web/src/pages/RegisterPage.jsx`

**Interfaces:**
* None

- [ ] **Step 1: Replace Inquiry with Registration in RegisterPage.jsx**

  Modify the file `apps/web/src/pages/RegisterPage.jsx` to update the titles, KineticHeadline, button text, and success text.
  
  Specifically:
  * Line 141: `<title>Private Coaching Registration | The Dance Director</title>`
  * Line 156: `text="Private Coaching *Registration*"`
  * Line 202: `We&rsquo;ve got your registration. Aman Adhikari and team will review your vision and reach out to you shortly at{' '}`
  * Line 446: `{isSubmitting ? 'SUBMITTING…' : 'SUBMIT REGISTRATION'}`

- [ ] **Step 2: Run linter and build to verify no syntax errors**

  Run `npm run lint` and `npm run build` inside `apps/web/`.

- [ ] **Step 3: Commit updates**

  Run:
  `git add apps/web/src/pages/RegisterPage.jsx && git commit -m "feat: rename Inquiry to Registration on Register Page"`

---

### Task 3: Update Header & Footer Navigation Links

**Files:**
* Modify: `apps/web/src/components/Header.jsx`
* Modify: `apps/web/src/components/Footer.jsx`

**Interfaces:**
* None

- [ ] **Step 1: Update Header navLinks**

  Edit `apps/web/src/components/Header.jsx` to add:
  `{ name: 'Magazine', path: '/magazine' }`
  between `Work of Art` and `Register`.

- [ ] **Step 2: Update Footer pages**

  Edit `apps/web/src/components/Footer.jsx` to add:
  `{ name: 'Magazine', path: '/magazine' }`
  between `Work of Art` and `Register`.

- [ ] **Step 3: Run linter and build to verify**

  Run `npm run lint` and `npm run build` inside `apps/web/`.

- [ ] **Step 4: Commit changes**

  Run:
  `git add apps/web/src/components/Header.jsx apps/web/src/components/Footer.jsx && git commit -m "feat: add Magazine tab to navigation header and footer"`

---

### Task 4: Implement Magazine & Article Page Components

**Files:**
* Create: `apps/web/src/pages/MagazinePage.jsx`
* Create: `apps/web/src/pages/ArticlePage.jsx`
* Modify: `apps/web/src/App.jsx`

**Interfaces:**
* Consumes: `articles` from `src/data/articles.js`

- [ ] **Step 1: Write MagazinePage.jsx**

  Write to `apps/web/src/pages/MagazinePage.jsx` using:
  ```jsx
  import React from 'react';
  import { Helmet } from 'react-helmet';
  import { Link } from 'react-router-dom';
  import { motion } from 'framer-motion';
  import Header from '@/components/Header.jsx';
  import Footer from '@/components/Footer.jsx';
  import KineticHeadline from '@/components/KineticHeadline.jsx';
  import Reveal, { RevealGroup, RevealItem } from '@/components/Reveal.jsx';
  import { articles } from '@/data/articles';
  import { rise } from '@/lib/motion';

  function MagazinePage() {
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

                {articles.length === 0 ? (
                  <div className="text-center py-20 border border-dashed border-border rounded-2xl">
                    <p className="text-muted-foreground">No articles published yet.</p>
                  </div>
                ) : (
                  <RevealGroup className="grid grid-cols-1 md:grid-cols-2 gap-8" staggerChildren={0.15}>
                    {articles.map((article) => (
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
  ```

- [ ] **Step 2: Write ArticlePage.jsx**

  Write to `apps/web/src/pages/ArticlePage.jsx` using:
  ```jsx
  import React from 'react';
  import { Helmet } from 'react-helmet';
  import { Link, useParams, Navigate } from 'react-router-dom';
  import { ArrowLeft } from 'lucide-react';
  import Header from '@/components/Header.jsx';
  import Footer from '@/components/Footer.jsx';
  import Reveal from '@/components/Reveal.jsx';
  import { articles } from '@/data/articles';

  function ArticlePage() {
    const { id } = useParams();
    const article = articles.find((a) => a.id === id);

    if (!article) {
      return <Navigate to="/magazine" replace />;
    }

    return (
      <>
        <Helmet>
          <title>{article.title} | The Dance Director Magazine</title>
          <meta name="description" content={article.summary} />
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
  ```

- [ ] **Step 3: Update App.jsx to register routes**

  Modify `apps/web/src/App.jsx` to register the new routes:
  1. Import `MagazinePage` and `ArticlePage`:
     ```javascript
     import MagazinePage from './pages/MagazinePage.jsx';
     import ArticlePage from './pages/ArticlePage.jsx';
     ```
  2. Add paths inside `<Routes>`:
     ```jsx
     <Route path="/magazine" element={<MagazinePage />} />
     <Route path="/magazine/:id" element={<ArticlePage />} />
     ```

- [ ] **Step 4: Verify build compiles and runs without warnings**

  Run `npm run lint` and `npm run build` inside `apps/web/`.

- [ ] **Step 5: Commit changes**

  Run:
  `git add apps/web/src/pages/MagazinePage.jsx apps/web/src/pages/ArticlePage.jsx apps/web/src/App.jsx && git commit -m "feat: implement Magazine & Article Detail pages and routing"`
