import { lazy, Suspense } from 'react';
import { Routes, Route, matchPath, useLocation } from 'react-router-dom';
import routes from './data/routes.json';
import ErrorBoundary from './components/ErrorBoundary';
import HeroSection from './components/HeroSection';
import useDeferredContent from './hooks/useDeferredContent';
import useMediaQuery from './hooks/useMediaQuery';
import loadLocale from './locales/loadLocale';

const Home = lazy(() => import('./pages/Home'));
const Resume = lazy(() => import('./pages/Resume'));

// 언어 데이터를 불러오기 전에도 표시해야 하는 문구
const notices = {
  ko: { error: '페이지를 불러오지 못했습니다. 새로고침해 주세요.', loading: '불러오는 중입니다.' },
  en: { error: 'The page could not be loaded. Please refresh.', loading: 'Loading.' },
};

function getLocale(pathname) {
  const route = Object.values(routes).find(({ portfolio, resume }) =>
    matchPath(portfolio, pathname) || matchPath(resume, pathname)
  );
  return route?.locale ?? 'ko';
}

function LocalePage({ page: Page, id, ...props }) {
  const { locale } = routes[id];
  // 페이지 코드가 도착한 뒤에 요청하면 순서대로 기다리게 되므로 언어 데이터를 동시에 요청한다.
  // 실패하면 페이지에서 같은 요청을 읽을 때 ErrorBoundary가 안내한다.
  loadLocale(locale).catch(() => {});
  return <Page profileId={id} locale={locale} {...props} />;
}

function Portfolio({ id, route }) {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const job = route.showJob ? route.job : null;
  const loadContent = useDeferredContent();

  return (
    <main className="mainCont">
      <HeroSection job={job} isMobile={isMobile} />
      <Suspense fallback={null}>
        {loadContent && <LocalePage page={Home} id={id} isMobile={isMobile} job={job} />}
      </Suspense>
    </main>
  );
}

function App() {
  const { pathname } = useLocation();
  const notice = notices[getLocale(pathname)];

  return (
    <ErrorBoundary resetKey={pathname} fallback={<main className="access_notice" role="alert">{notice.error}</main>}>
      <Suspense fallback={<div className="access_notice" role="status">{notice.loading}</div>}>
        {/* 같은 페이지의 다른 언어로 이동할 때 화면을 유지하도록 element에 key를 지정하지 않는다. */}
        <Routes>
          {Object.entries(routes).map(([id, route]) => [
            <Route key={route.portfolio} path={route.portfolio} element={<Portfolio id={id} route={route} />} />,
            <Route key={route.resume} path={route.resume} element={<LocalePage page={Resume} id={id} />} />,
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
