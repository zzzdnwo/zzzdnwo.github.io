import { useEffect, useRef } from 'react';

export default function useRevealOnScroll({ threshold = 0.1, rootMargin = '25% 0px 0px 0px' } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    if (typeof window.IntersectionObserver !== 'function') {
      element.classList.add('show');
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => element.classList.toggle('show', entry.isIntersecting),
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin, threshold]);

  return ref;
}
