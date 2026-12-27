import { lazy, Suspense, useEffect, useState } from 'react';
import ErrorBoundary from './ErrorBoundary';
import useMediaQuery from '../hooks/useMediaQuery';

const ThreeCanvas = lazy(() => import('./hero/ThreeCanvas'));

function AnimatedBackground({ visible }) {
  const [ready, setReady] = useState(false);
  const [tabActive, setTabActive] = useState(() => !document.hidden);
  const playing = visible && tabActive;

  useEffect(() => {
    const update = () => setTabActive(!document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  useEffect(() => {
    if (!playing || ready) return;
    const start = () => setReady(true);
    if (window.requestIdleCallback) {
      const id = window.requestIdleCallback(start, { timeout: 1000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(start, 100);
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
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  return (
    <>
      <div className="main_bg" aria-hidden="true" />
      <ErrorBoundary fallback={null}>
        {!reducedMotion && <AnimatedBackground visible={visible} />}
      </ErrorBoundary>
    </>
  );
}
