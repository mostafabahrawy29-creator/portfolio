import { useEffect, useRef, useState } from 'react';

/**
 * useCounter — counts from 0 to `target` over `duration` ms
 * when the element enters the viewport. Respects reduced-motion.
 *
 * Usage:
 *   const { ref, display } = useCounter(541909, { duration: 1600 });
 *   <dd ref={ref}>{display}</dd>
 */
export function useCounter(target, { duration = 1400, decimals = 0 } = {}) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(formatValue(0, decimals));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (reduced) {
      setDisplay(formatValue(target, decimals));
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        function tick(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(formatValue(target * eased, decimals));
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration, decimals, reduced]);

  return { ref, display };
}

function formatValue(val, decimals) {
  if (decimals > 0) return val.toFixed(decimals);
  // integers: format with commas if large
  const rounded = Math.round(val);
  if (rounded >= 1000) return rounded.toLocaleString('en-US');
  return String(rounded);
}
