import { lazy, Suspense, useEffect, useState } from 'react';
import ErrorBoundary from './ErrorBoundary';
import useMediaQuery from '../hooks/useMediaQuery';

const Spline = lazy(() => import('@splinetool/react-spline'));

function SplineScene({ visible }) {
  const [scene] = useState(() =>
    window.devicePixelRatio > 2 && window.matchMedia?.('(pointer: coarse)').matches
      ? require('../assets/images/scene-mobile-2x.splinecode')
      : require('../assets/images/scene-clean.splinecode')
  );
  const [ready, setReady] = useState(false);
  const [app, setApp] = useState(null);

  useEffect(() => {
    if (!visible || ready) return undefined;
    const start = () => setReady(true);
    if (window.requestIdleCallback) {
      const id = window.requestIdleCallback(start, { timeout: 1000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(start, 100);
    return () => window.clearTimeout(id);
  }, [ready, visible]);

  useEffect(() => {
    if (!app) return undefined;
    function syncPlayback() {
      if (!visible || document.hidden) {
        if (!app.isStopped) app.stop();
      } else if (app.isStopped) {
        app.play();
      }
    }
    syncPlayback();
    document.addEventListener('visibilitychange', syncPlayback);
    return () => document.removeEventListener('visibilitychange', syncPlayback);
  }, [app, visible]);

  if (!ready) return null;
  return (
    <div className="spline_background" aria-hidden="true" style={{ visibility: visible ? 'visible' : 'hidden' }}>
      <Suspense fallback={null}>
        <Spline scene={scene} onLoad={setApp} />
      </Suspense>
    </div>
  );
}

export default function HeroBackground({ visible }) {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  return (
    <>
      <div className="main_bg" aria-hidden="true" />
      <ErrorBoundary fallback={null}>
        {!prefersReducedMotion && <SplineScene visible={visible} />}
      </ErrorBoundary>
    </>
  );
}
