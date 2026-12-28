import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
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

if (container.hasChildNodes()) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}
