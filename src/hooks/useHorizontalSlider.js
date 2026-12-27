import { useCallback, useEffect, useRef, useState } from 'react';

export default function useHorizontalSlider({ enabled, itemCount }) {
  const sliderRef = useRef(null);
  const [index, setIndex] = useState(0);

  const scrollToIndex = useCallback((nextIndex) => {
    if (!enabled) return;

    const slider = sliderRef.current;
    const item = slider?.children[nextIndex];
    if (!item) return;

    // 가운데 정렬된 경력 목록도 첫 카드의 시작점을 0으로 맞춥니다.
    const left = item.offsetLeft - slider.firstElementChild.offsetLeft;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    slider.scrollTo({ left, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [enabled]);

  const goToPrevious = useCallback(() => {
    scrollToIndex(Math.max(index - 1, 0));
  }, [index, scrollToIndex]);

  const goToNext = useCallback(() => {
    scrollToIndex(Math.min(index + 1, itemCount - 1));
  }, [index, itemCount, scrollToIndex]);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!enabled || !slider) return undefined;
    let frame;

    const updateIndex = () => {
      frame = null;
      const items = slider.children;
      if (!items.length) return;
      const left = slider.scrollLeft + items[0].offsetLeft;
      let closest = 0;
      for (let i = 1; i < items.length; i++) {
        if (Math.abs(left - items[i].offsetLeft) < Math.abs(left - items[closest].offsetLeft)) {
          closest = i;
        }
      }
      setIndex(closest);
    };

    // 스크롤 도중 터치나 키보드 포커스가 이동해도 실제 보이는 카드를 기준으로 합니다.
    const scheduleUpdate = () => {
      if (frame == null) frame = window.requestAnimationFrame(updateIndex);
    };

    updateIndex();
    slider.addEventListener('scroll', scheduleUpdate, { passive: true });
    slider.addEventListener('scrollend', scheduleUpdate);
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      slider.removeEventListener('scroll', scheduleUpdate);
      slider.removeEventListener('scrollend', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame != null) window.cancelAnimationFrame(frame);
    };
  }, [enabled, itemCount]);

  return { goToNext, goToPrevious, index, scrollToIndex, sliderRef };
}
