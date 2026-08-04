import React from 'react';

/**
 * The last line of defence.
 *
 * A React render error unmounts the whole tree, and since the header and footer
 * live inside each page that leaves an empty document — no branding, no
 * navigation, nothing to click. This catches the throw and puts up something
 * that at least identifies the site and offers a way out.
 *
 * Deliberately plain markup: whatever broke may well have been a component or a
 * motion variant, so the fallback leans on nothing but the theme's own CSS
 * variables. It has to work when the rest doesn't.
 *
 * Still a class — `componentDidCatch` has no hook equivalent.
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    // No error reporting service is wired up, so the console is the only place
    // this can go. Worth replacing if one is ever added.
    console.error('Unhandled render error:', error, info?.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <div
        style={{
          minHeight: '100dvh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1.25rem',
          padding: '2rem',
          textAlign: 'center',
          background: 'hsl(var(--background))',
          color: 'hsl(var(--foreground))',
        }}
      >
        <p
          style={{
            fontSize: '0.75rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'hsl(var(--primary))',
          }}
        >
          The Dance Director
        </p>
        <h1 style={{ fontSize: 'clamp(1.75rem, 5vw, 3rem)', fontWeight: 900, margin: 0 }}>
          Something went wrong.
        </h1>
        <p style={{ color: 'hsl(var(--muted-foreground))', maxWidth: '38ch' }}>
          This page failed to load. Reloading usually fixes it.
        </p>
        {/* A full document load, not a client-side route change — the router
            state is part of what may be broken. */}
        <a
          href="/"
          style={{
            marginTop: '0.5rem',
            padding: '0.9rem 2rem',
            borderRadius: '999px',
            background: 'hsl(var(--primary))',
            color: 'hsl(var(--primary-foreground))',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textDecoration: 'none',
          }}
        >
          RELOAD THE SITE
        </a>
      </div>
    );
  }
}

export default ErrorBoundary;
