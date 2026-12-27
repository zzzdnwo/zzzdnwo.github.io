import Button from './Button';
import useHorizontalSlider from '../hooks/useHorizontalSlider';

export default function Carousel({
  className, listClassName, label, isMobile, items, renderItem,
}) {
  const slider = useHorizontalSlider({ enabled: isMobile, itemCount: items.length });

  return (
    <div className={className}>
      {isMobile && slider.index > 0 && (
        <Button className="arrow prev" onClick={slider.goToPrevious} aria-label={`이전 ${label}`} />
      )}
      <ul ref={slider.sliderRef} className={listClassName ? `${listClassName} slider` : 'slider'}>
        {items.map(renderItem)}
      </ul>
      {isMobile && slider.index < items.length - 1 && (
        <Button className="arrow next" onClick={slider.goToNext} aria-label={`다음 ${label}`} />
      )}
      {isMobile && (
        <div className="dots" aria-label={`${label} 슬라이드 선택`}>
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
