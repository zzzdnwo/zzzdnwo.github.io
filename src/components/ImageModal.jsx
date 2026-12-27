import { useCallback } from 'react';
import useDialog from '../hooks/useDialog';
import Button from './Button';

export default function ImageModal({ images, selectedIndex, setSelectedIndex }) {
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

  if (!activeImage) return null;

  return (
    <div className="image_modal" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) close();
    }}>
      <div
        ref={dialogRef}
        className="modal_contents_arrowWrap"
        role="dialog"
        aria-modal="true"
        aria-label={`${activeImage.label} 확대 보기`}
      >
        <div className="image_modal_content">
          <Button className="btn_modalClose" onClick={close} aria-label="확대 화면 닫기">
            ✕
          </Button>
          {activeImage.isVideo ? (
            <video
              key={activeImage.src}
              src={activeImage.src}
              poster={activeImage.thumbnail}
              aria-label={`${activeImage.label} 영상`}
              controls
              playsInline
              muted
              loop
              autoPlay={!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches}
            />
          ) : (
            <img src={activeImage.src} alt={`${activeImage.label} 확대 이미지`} decoding="async" />
          )}
        </div>

        <Button className="btn_prev" onClick={selectPrevious} aria-label="이전 작업 화면">
          이전으로
        </Button>
        <Button className="btn_next" onClick={selectNext} aria-label="다음 작업 화면">
          다음으로
        </Button>
      </div>
    </div>
  );
}
