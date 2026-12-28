// 스크롤처럼 연속으로 발생하는 이벤트를 화면 프레임당 한 번만 처리한다.
export default function throttleToFrame(callback) {
  let frame = null;

  function schedule() {
    if (frame !== null) return;
    frame = window.requestAnimationFrame(() => {
      frame = null;
      callback();
    });
  }

  schedule.cancel = () => {
    if (frame !== null) window.cancelAnimationFrame(frame);
    frame = null;
  };

  return schedule;
}
