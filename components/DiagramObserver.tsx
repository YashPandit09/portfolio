'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Draws each system diagram's arrows in the first time it scrolls into view.
// Without JavaScript, or with reduced motion, diagrams simply render fully drawn.
export default function DiagramObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-drawn');
          io.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -12% 0px' }
    );

    document.querySelectorAll('.diagram:not(.is-drawn)').forEach((el) => {
      const { top, bottom } = el.getBoundingClientRect();
      // Already on screen (e.g. after a reload mid-page): show it as-is rather than replay.
      if (top < window.innerHeight && bottom > 0) el.classList.add('is-drawn', 'is-static');
      else io.observe(el);
    });
    document.documentElement.classList.add('draw-ready');

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
