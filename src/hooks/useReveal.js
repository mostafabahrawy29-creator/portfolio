import { useEffect, useRef } from 'react';

/**
 * Progressive scroll-reveal hook.
 * Elements stay visible by default in static HTML/JS failure cases, and transition
 * cleanly from pending -> visible when intersecting the viewport.
 */
export function useReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      node.setAttribute('data-reveal', 'visible');
      return undefined;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      node.setAttribute('data-reveal', 'visible');
      return undefined;
    }

    node.setAttribute('data-reveal', 'pending');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            node.setAttribute('data-reveal', 'visible');
            observer.unobserve(node);
          }
        });
      },
      {
        threshold: options.threshold ?? 0.12,
        rootMargin: options.rootMargin ?? '0px 0px -36px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [options.rootMargin, options.threshold]);

  return ref;
}
