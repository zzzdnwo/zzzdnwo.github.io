import React, { startTransition } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App, { prepareResume } from './App';
import './assets/scss/global.scss';
import '@fontsource/poppins/latin-700.css';
import './assets/scss/_home-hero.scss';

const container = document.getElementById('root');
const app = (
  <BrowserRouter
    basename={process.env.PUBLIC_URL}
    future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
  >
    <App />
  </BrowserRouter>
);

const resumeReady = prepareResume(window.location.pathname);

if (resumeReady) {
  // React에서 불러오는 중 화면을 띄우면 본문이 최대 300ms 늦어지므로, HTML에 넣은 안내 문구를 보여 주다가 이력서를 바로 그린다.
  resumeReady.then(() => startTransition(() => ReactDOM.createRoot(container).render(app)));
} else if (container.hasChildNodes()) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}
