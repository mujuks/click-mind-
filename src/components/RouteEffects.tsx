import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Click Mind | Build • Design • Grow — Websites, Branding & Digital Solutions',
  '/about': 'About Us | Click Mind',
  '/services': 'Services | Click Mind',
  '/classes': 'Classes & Training | Click Mind',
  '/portfolio': 'Portfolio | Click Mind',
  '/pricing': 'Pricing | Click Mind',
  '/contact': 'Contact Us | Click Mind',
  '/quote': 'Get a Quote | Click Mind',
  '/payment': 'Payment | Click Mind',
  '/blog': 'Blog | Click Mind',
};

/**
 * Runs on every route change: keeps `document.title` in sync and resets
 * scroll (or honours an in-page hash target such as the skip link's `#main`).
 */
export function RouteEffects() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (pathname.startsWith('/blog/')) {
      document.title = 'Article | Click Mind Blog';
    } else {
      document.title = PAGE_TITLES[pathname] ?? 'Page Not Found | Click Mind';
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'instant' });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

