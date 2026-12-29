import { useCallback, useLayoutEffect, useRef } from 'react';
import useDialog from '../hooks/useDialog';
import useSwipe from '../hooks/useSwipe';
import { useLocale } from '../locales/LocaleContext';
import { prefersReducedMotion } from '../utils/motion';
import Button from './Button';
import ViewerImage from './ViewerImage';
import '../assets/scss/_image-modal.scss';

export default function ImageModal({ images, selectedIndex, setSelectedIndex }) {
  const { viewer } = useLocale().messages;
  const contentRef = useRef(null);
  const activeImage = images[selectedIndex];
  const close = useCallback(() => setSelectedIndex(null), [setSelectedIndex]);
  const selectPrevious = useCallback(() => {
    setSelectedIndex((current) => (current === 0 ? images.length - 1 : current - 1));
  }, [images.length, setSelectedIndex]);
  const selectNext = useCallback(() => {
    setSelectedIndex((current) => (current === images.length - 1 ? 0 : current + 1));
  }, [images.length, setSelectedIndex]);

  const handleNavigation = useCallback(event => {
    if (event.target.tagName === 'VIDEO') return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    event.preventDefault();
    event.stopPropagation();
    if (event.key === 'ArrowLeft') selectPrevious();
    else selectNext();
  }, [selectPrevious, selectNext]);

  const dialogRef = useDialog({
    isOpen: !!activeImage,
    onClose: close,
    onKeyDown: handleNavigation,
    capture: true,
  });

  const swipeRef = useSwipe({ onPrevious: selectPrevious, onNext: selectNext });

  // 긴 이미지를 내려 보다가 넘겨도 다음 화면은 맨 위부터 보여 준다.
  useLayoutEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0;
  }, [selectedIndex]);

  if (!activeImage) return null;

  return (
    <div ref={swipeRef} className="image_modal" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) close();
    }}>
      <div
        ref={dialogRef}
        className="modal_contents_arrowWrap"
        role="dialog"
        aria-modal="true"
        aria-label={viewer.dialog(activeImage.label)}
      >
        <div className="image_modal_content" ref={contentRef}>
          <Button className="btn_modalClose" onClick={close} aria-label={viewer.close}>
            ✕
          </Button>
          {activeImage.isVideo ? (
            <video
              key={activeImage.src}
              src={activeImage.src}
              poster={activeImage.thumbnail}
              aria-label={viewer.video(activeImage.label)}
              controls
              playsInline
              muted
              loop
              autoPlay={!prefersReducedMotion()}
            />
          ) : (
            <ViewerImage
              key={activeImage.src}
              screen={activeImage}
              nextScreen={images[(selectedIndex + 1) % images.length]}
            />
          )}
        </div>

        <Button className="btn_prev" onClick={selectPrevious} aria-label={viewer.previous} />
        <p className="image_caption" aria-live="polite">
          <span className="image_label">{activeImage.label}</span>
          <span className="image_count">{selectedIndex + 1} / {images.length}</span>
        </p>
        <Button className="btn_next" onClick={selectNext} aria-label={viewer.next} />
      </div>
    </div>
  );
}
