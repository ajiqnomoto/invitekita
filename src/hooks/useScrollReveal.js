import { useEffect } from 'react';

/**
 * Observes all elements with [data-reveal] inside the document (or container)
 * and adds `.is-visible` when they enter the viewport.
 */
export function useScrollReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, deps);
}
