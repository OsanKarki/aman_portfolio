import React from 'react';
import { Route, Routes, BrowserRouter as Router, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Toaster } from '@/components/ui/sonner';
import ScrollToTop from './components/ScrollToTop.jsx';
import RouteMeta from './components/RouteMeta.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import WorkOfArtPage from './pages/WorkOfArtPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import MagazinePage from './pages/MagazinePage.jsx';
import ArticlePage from './pages/ArticlePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { EASE } from './lib/motion';

/**
 * Pages animate in — but nothing animates out.
 *
 * This is the third approach; the first two were removed for the same reason.
 * An AnimatePresence crossfade with mode="wait" held the incoming page until
 * the outgoing one had left (~0.8s of empty screen), and a curtain sweep put a
 * half-second of colour over the swap. Both inserted a wait between the click
 * and the page.
 *
 * There's no AnimatePresence and no exit variant here, so the new route mounts
 * and paints immediately and is interactive at once — it simply lifts and
 * settles while you're already looking at it. `key` on the pathname is what
 * replays it per navigation.
 */
function AnimatedRoutes() {
  const location = useLocation();
  const reduced = useReducedMotion();

  return (
    <motion.div
      key={location.pathname}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.994 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: reduced ? 0.2 : 0.45, ease: EASE }}
    >
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/work-of-art" element={<WorkOfArtPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/magazine" element={<MagazinePage />} />
        <Route path="/magazine/:id" element={<ArticlePage />} />
        {/* Catch-all. Without it an unmatched path renders nothing at all,
            because the header and footer live inside the pages. */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </motion.div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <ScrollToTop />
        <RouteMeta />
        <ScrollProgress />
        <AnimatedRoutes />
        <Toaster />
      </Router>
    </ErrorBoundary>
  );
}

export default App;
