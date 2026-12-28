export const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

// 이벤트가 일어난 시점의 설정을 읽는다. 설정 변경에 맞춰 다시 렌더링할 때는 useMediaQuery를 사용한다.
export function prefersReducedMotion() {
  return Boolean(window.matchMedia?.(reducedMotionQuery).matches);
}

export function getScrollBehavior() {
  return prefersReducedMotion() ? 'auto' : 'smooth';
}
