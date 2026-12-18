'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Fades in every [data-reveal] element as it scrolls into view.
 * The `js` class is set by an inline script in the root layout before paint;
 * a CSS fallback in globals.css reveals everything if this never runs.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.dataset.visible = 'true';
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    document.querySelectorAll('[data-reveal]:not([data-visible])').forEach((el) => observer.observe(el));
    document.documentElement.setAttribute('data-reveal-ready', '');
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
