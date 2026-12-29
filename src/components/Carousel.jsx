import { useCallback, useLayoutEffect, useRef } from 'react';
import Button from './Button';
import useHorizontalSlider from '../hooks/useHorizontalSlider';
import { useLocale } from '../locales/LocaleContext';

export default function Carousel({
  className, listClassName, label, isMobile, items, renderItem,
}) {
  const { carousel } = useLocale().messages;
  const slider = useHorizontalSlider({ enabled: isMobile, itemCount: items.length });
  const containerRef = useRef(null);
  const lostFocusRef = useRef(false);
  const arrowRef = useCallback(button => () => {
    lostFocusRef.current = document.activeElement === button;
  }, []);

  // 양 끝에서 포커스를 가진 화살표가 사라지면 남은 화살표로 옮겨 키보드로 계속 탐색할 수 있게 한다.
  useLayoutEffect(() => {
    if (!lostFocusRef.current) return;
    lostFocusRef.current = false;
    containerRef.current.querySelector('.arrow')?.focus({ preventScroll: true });
  });

  return (
    <div className={className} ref={containerRef}>
      {isMobile && slider.index > 0 && (
        <Button ref={arrowRef} className="arrow prev" onClick={slider.goToPrevious} aria-label={carousel.previous(label)} />
      )}
      <ul ref={slider.sliderRef} className={listClassName ? `${listClassName} slider` : 'slider'}>
        {items.map(renderItem)}
      </ul>
      {isMobile && slider.index < items.length - 1 && (
        <Button ref={arrowRef} className="arrow next" onClick={slider.goToNext} aria-label={carousel.next(label)} />
      )}
      {/* 화면을 보지 않는 사용자에게 현재 위치를 음성으로 알린다. */}
      {isMobile && (
        <p className="sr-only" role="status">{carousel.position(label, slider.index + 1, items.length)}</p>
      )}
    </div>
  );
}
