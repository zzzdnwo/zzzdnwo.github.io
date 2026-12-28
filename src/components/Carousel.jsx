import { useCallback, useRef } from 'react';
import Button from './Button';
import useHorizontalSlider from '../hooks/useHorizontalSlider';

export default function Carousel({
  className, listClassName, label, isMobile, items, renderItem,
}) {
  const slider = useHorizontalSlider({ enabled: isMobile, itemCount: items.length });
  const dotsRef = useRef(null);
  // 양 끝에서 포커스를 가진 화살표가 사라질 때만 해당 선택 버튼으로 이동합니다.
  const arrowRef = useCallback(button => {
    if (!button) return;
    return () => {
      if (document.activeElement !== button) return;
      const dots = dotsRef.current;
      const target = button.classList.contains('prev') ? dots?.firstElementChild : dots?.lastElementChild;
      target?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <div className={className}>
      {isMobile && slider.index > 0 && (
        <Button ref={arrowRef} className="arrow prev" onClick={slider.goToPrevious} aria-label={`이전 ${label}`} />
      )}
      <ul ref={slider.sliderRef} className={listClassName ? `${listClassName} slider` : 'slider'}>
        {items.map(renderItem)}
      </ul>
      {isMobile && slider.index < items.length - 1 && (
        <Button ref={arrowRef} className="arrow next" onClick={slider.goToNext} aria-label={`다음 ${label}`} />
      )}
      {isMobile && (
        <div className="dots" ref={dotsRef} role="group" aria-label={`${label} 슬라이드 선택`}>
          {items.map((item, index) => (
            <Button
              key={item.id}
              className={index === slider.index ? 'on' : ''}
              onClick={() => slider.scrollToIndex(index)}
              aria-label={`${item.title} 보기`}
              aria-current={index === slider.index ? 'true' : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}
