import { useCallback, useRef } from 'react';

/**
 * useTilt — 3D perspective tilt on mousemove.
 * Returns { ref } to attach to any card element.
 * On mouseleave the card springs back to flat.
 * Respects prefers-reduced-motion.
 */
export function useTilt({ max = 14, perspective = 900, scale = 1.03 } = {}) {
  const ref = useRef(null);
  const rafId = useRef(null);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleMouseMove = useCallback(
    (e) => {
      if (reduced) return;
      const el = ref.current;
      if (!el) return;
      if (rafId.current) cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / (rect.width / 2);   // -1 → +1
        const dy = (e.clientY - cy) / (rect.height / 2);  // -1 → +1
        const rotX = -dy * max;
        const rotY = dx * max;
        el.style.transform = `perspective(${perspective}px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`;
        el.style.transition = 'transform 80ms linear';
      });
    },
    [max, perspective, scale, reduced]
  );

  const handleMouseLeave = useCallback(() => {
    if (rafId.current) cancelAnimationFrame(rafId.current);
    const el = ref.current;
    if (!el) return;
    el.style.transition = 'transform 480ms cubic-bezier(0.23, 1, 0.32, 1)';
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)';
  }, []);

  return { ref, handleMouseMove, handleMouseLeave };
}
