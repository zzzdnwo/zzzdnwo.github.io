import { useLayoutEffect, useRef } from 'react';
import { prefersReducedMotion } from '../utils/motion';

// 컨테이너 안의 [data-reveal] 요소에 등장 효과를 한 번씩 적용한다.
export default function useRevealOnce() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    if (!window.IntersectionObserver || prefersReducedMotion()) return;

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('is-revealed');
        observer.unobserve(target);
      }
    });
    // 첫 화면은 그리기 전에 시작하고 이후 항목은 화면에 들어올 때 한 번만 실행합니다.
    const targets = containerRef.current.querySelectorAll('[data-reveal]');
    for (const target of targets) {
      const { top, bottom } = target.getBoundingClientRect();
      if (top < window.innerHeight && bottom > 0) target.classList.add('is-revealed');
      else observer.observe(target);
    }
    return () => observer.disconnect();
  }, []);

  return containerRef;
}
