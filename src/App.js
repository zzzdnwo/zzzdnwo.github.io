import { lazy, Suspense, useLayoutEffect } from 'react';
import { preinit } from 'react-dom';
import { Routes, Route, matchPath, useLocation, useNavigationType } from 'react-router-dom';
import routes from './data/routes.json';
import ErrorBoundary from './components/ErrorBoundary';
import HeroSection from './components/HeroSection';
import useDeferredContent from './hooks/useDeferredContent';
import useMediaQuery from './hooks/useMediaQuery';
import loadLocale from './locales/loadLocale';

const Home = lazy(() => import('./pages/Home'));
// 청크 이름은 build-pages.cjs에서 이력서 파일을 찾는 데도 사용한다.
const loadResume = () => import(/* webpackChunkName: "resume" */ './pages/Resume');
let Resume = lazy(loadResume);

const bodyFont = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';

// 언어 데이터를 불러오기 전에도 표시해야 하는 문구. build-pages.cjs에서 이력서 HTML에도 넣는다.
export const notices = {
  ko: { error: '페이지를 불러오지 못했습니다. 새로고침해 주세요.', loading: '불러오는 중입니다.' },
  en: { error: 'The page could not be loaded. Please refresh.', loading: 'Loading.' },
};

function getLocale(pathname) {
  const route = Object.values(routes).find(({ portfolio, resume }) =>
    matchPath(portfolio, pathname) || matchPath(resume, pathname)
  );
  return route?.locale ?? 'ko';
}

// 글꼴 서버가 느리거나 막혀도 본문이 기다리지 않도록 페이지 스타일과 따로 받는다. 그동안은 시스템 글꼴로 표시한다.
const loadBodyFont = () => preinit(bodyFont, { as: 'style' });

// 이력서 주소로 접속했을 때 필요한 파일을 모두 받는다. 이력서가 아니면 null을 반환한다.
export function prepareResume(pathname) {
  const route = Object.values(routes).find(({ resume }) => matchPath(resume, pathname));
  if (!route) return null;
  loadBodyFont();
  // 실패하면 화면을 그릴 때 다시 요청하고, 그때도 실패하면 ErrorBoundary가 안내한다.
  return Promise.allSettled([
    // lazy는 받아 둔 파일도 안내 화면을 거쳐 표시하므로, 처음 그리기 전에 받은 컴포넌트로 바꾼다.
    loadResume().then(module => { Resume = module.default; }),
    loadLocale(route.locale),
  ]);
}

function LocalePage({ page: Page, id, ...props }) {
  const { locale } = routes[id];
  // 페이지 코드가 도착한 뒤에 요청하면 순서대로 기다리게 되므로 언어 데이터를 동시에 요청한다.
  // 실패하면 페이지에서 같은 요청을 읽을 때 ErrorBoundary가 안내한다.
  loadLocale(locale).catch(() => {});
  loadBodyFont();
  return <Page profileId={id} locale={locale} {...props} />;
}

function Portfolio({ id, route }) {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const job = route.showJob ? route.job : null;
  const loadContent = useDeferredContent();
  const navigationType = useNavigationType();

  // 이력서에서 링크로 들어오면 맨 위부터 보여 준다. 언어를 바꿀 때는 다시 마운트하지 않아 읽던 위치를 유지한다.
  useLayoutEffect(() => {
    if (navigationType === 'PUSH') window.scrollTo({ top: 0, behavior: 'instant' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
