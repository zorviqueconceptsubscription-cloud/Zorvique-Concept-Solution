'use client';

import { useEffect } from 'react';

/**
 * Drives the process timeline: sets `--progress` (0–1) on the target as it
 * scrolls past the viewport's reading line, and marks each [data-step-marker]
 * as active once reached. Writes straight to the DOM — no React re-renders.
 */
export function TimelineProgress({ targetId }) {
  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const markers = [...el.querySelectorAll('[data-step-marker]')];
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.55;
      const rect = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (line - rect.top) / rect.height));
      el.style.setProperty('--progress', progress.toFixed(4));
      for (const m of markers) {
        const r = m.getBoundingClientRect();
        if (r.top + r.height / 2 <= line) m.setAttribute('data-active', '');
        else m.removeAttribute('data-active');
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [targetId]);

  return null;
}
