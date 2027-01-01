import React from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import { site } from '@/data/site';

/**
 * Gives every route its own canonical URL.
 *
 * This must not be hardcoded in index.html: that file is served for every
 * route, so a canonical there tells Google each page is a copy of the home
 * page and keeps the others out of search results.
 */
function RouteMeta() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, '') || '/';
  const url = `${site.url}${path}`;

  return (
    <Helmet>
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
    </Helmet>
  );
}

export default RouteMeta;
