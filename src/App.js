import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import routes from './data/routes.json';
import ErrorBoundary from './components/ErrorBoundary';
import HeroSection from './components/HeroSection';
import useDeferredContent from './hooks/useDeferredContent';
import useMediaQuery from './hooks/useMediaQuery';

const Home = lazy(() => import('./pages/Home'));
const Resume = lazy(() => import('./pages/Resume'));

function Portfolio({ id, route }) {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const job = route.showJob ? route.job : null;
  const loadContent = useDeferredContent();

  return (
    <main className="mainCont">
      <HeroSection job={job} isMobile={isMobile} />
      <Suspense fallback={null}>
        {loadContent && <Home profileId={id} isMobile={isMobile} job={job} />}
      </Suspense>
    </main>
  );
}

function App() {
  return (
    <ErrorBoundary fallback={<main className="access_notice" role="alert">페이지를 불러오지 못했습니다. 새로고침해 주세요.</main>}>
      <Suspense fallback={<div className="access_notice" role="status">불러오는 중입니다.</div>}>
        <Routes>
          {Object.entries(routes).map(([id, route]) => [
            <Route key={route.portfolio} path={route.portfolio} element={<Portfolio key={id} id={id} route={route} />} />,
            <Route key={route.resume} path={route.resume} element={<Resume key={id} profileId={id} />} />,
          ])}
          <Route path="*" element={
            <main className="access_notice">
              <h1>전달받은 링크를 통해 접근할 수 있습니다.</h1>
            </main>
          } />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;
