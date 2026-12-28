import throttleToFrame from './throttleToFrame';

export function isAtPageEnd() {
  return window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
}

// 처음 한 번 실행한 뒤 스크롤하거나 화면 크기, 지정한 요소의 크기가 바뀔 때마다 다시 실행한다.
// 반환한 함수를 호출하면 감지를 멈춘다.
export default function watchViewport(update, elements = []) {
  const scheduleUpdate = throttleToFrame(update);
  const observer = window.ResizeObserver && new ResizeObserver(scheduleUpdate);

  update();
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  elements.forEach(element => observer?.observe(element));

  return () => {
    window.removeEventListener('scroll', scheduleUpdate);
    window.removeEventListener('resize', scheduleUpdate);
    observer?.disconnect();
    scheduleUpdate.cancel();
  };
}
