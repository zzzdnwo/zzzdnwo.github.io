import { lazy, Suspense, useEffect, useState } from 'react';
import ErrorBoundary from './ErrorBoundary';
import useMediaQuery from '../hooks/useMediaQuery';
import { reducedMotionQuery } from '../utils/motion';

const ThreeCanvas = lazy(() => import('./hero/ThreeCanvas'));

function AnimatedBackground({ visible }) {
  const [ready, setReady] = useState(false);
  const [tabActive, setTabActive] = useState(() => typeof document !== 'undefined' && !document.hidden);
  const playing = visible && tabActive;

  useEffect(() => {
    const update = () => setTabActive(!document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  useEffect(() => {
    if (!playing || ready) return;
    // 제목과 본문 로딩을 우선하고 배경 마스크가 열리기 전에 장면을 준비한다.
    const timer = window.setTimeout(() => setReady(true), 550);
    return () => window.clearTimeout(timer);
  }, [playing, ready]);

  if (!ready) return null;

  return (
    <Suspense fallback={null}>
      <ThreeCanvas playing={playing} />
    </Suspense>
  );
}

export default function ThreeBackground({ visible }) {
  const reducedMotion = useMediaQuery(reducedMotionQuery);

  return (
    <>
      <div className="main_bg" aria-hidden="true" />
      <ErrorBoundary fallback={null}>
        {!reducedMotion && <AnimatedBackground visible={visible} />}
      </ErrorBoundary>
    </>
  );
}
