import { useCallback, useEffect, useRef } from 'react';

const minDistance = 50;
// 영상 아래쪽의 재생 막대를 움직일 때는 화면을 넘기지 않는다.
const videoControlsHeight = 72;

function canStartSwipe({ target, touches }) {
  if (touches.length !== 1 || window.visualViewport?.scale > 1.01) return false;
  return target.tagName !== 'VIDEO'
    || touches[0].clientY < target.getBoundingClientRect().bottom - videoControlsHeight;
}

// 반환한 ref를 연결한 요소에서 좌우로 미는 동작을 감지한다.
export default function useSwipe({ onPrevious, onNext }) {
  const handlersRef = useRef(null);

  useEffect(() => {
    handlersRef.current = { onPrevious, onNext };
  }, [onPrevious, onNext]);

  return useCallback(element => {
    if (!element) return undefined;
    let start = null;

    function getDistance([touch]) {
      return { x: touch.clientX - start.x, y: touch.clientY - start.y };
    }

    function handleStart(event) {
      const [touch] = event.touches;
      start = canStartSwipe(event) ? { x: touch.clientX, y: touch.clientY } : null;
    }

    function handleMove(event) {
      if (!start) return;
      const { x, y } = getDistance(event.touches);
      // 가로로 밀 때 브라우저의 뒤로가기 제스처가 함께 실행되지 않게 한다.
      if (Math.abs(x) > Math.abs(y) && event.cancelable) event.preventDefault();
    }

    function handleEnd(event) {
      if (!start) return;
      const { x, y } = getDistance(event.changedTouches);
      start = null;
      // 세로로 긴 이미지를 스크롤하는 동작과 구분한다.
      if (Math.abs(x) < minDistance || Math.abs(x) < Math.abs(y) * 1.5) return;
      if (x > 0) handlersRef.current.onPrevious();
      else handlersRef.current.onNext();
    }

    function handleCancel() {
      start = null;
    }

    // React의 onTouchMove는 passive로 등록돼 기본 동작을 막을 수 없다.
    element.addEventListener('touchstart', handleStart, { passive: true });
    element.addEventListener('touchmove', handleMove, { passive: false });
    element.addEventListener('touchend', handleEnd);
    element.addEventListener('touchcancel', handleCancel);
    return () => {
      element.removeEventListener('touchstart', handleStart);
      element.removeEventListener('touchmove', handleMove);
      element.removeEventListener('touchend', handleEnd);
      element.removeEventListener('touchcancel', handleCancel);
    };
  }, []);
}
