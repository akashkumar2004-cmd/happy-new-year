import { useEffect, useRef } from 'react';

/**
 * Reveals an element once it scrolls into view by adding `is-visible`.
 * The visual transition lives in `.reveal` / `.reveal.is-visible` (index.css).
 */
export function useReveal({ threshold = 0.16, rootMargin = '0px 0px -7% 0px' } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    // If the browser cannot observe intersections, show everything immediately.
    if (typeof IntersectionObserver === 'undefined') {
      node.classList.add('is-visible');
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return ref;
}
