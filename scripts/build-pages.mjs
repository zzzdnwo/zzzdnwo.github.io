import fs from 'node:fs';
import path from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { createServer } from 'vite';

const root = path.resolve(import.meta.dirname, '..');
const readJson = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const routes = readJson('src/data/routes.json');
const { homepage } = readJson('package.json');

// 브라우저와 같은 컴포넌트로 첫 화면을 생성한다. 본문과 WebGL은 브라우저에서만 로드한다.
const vite = await createServer({ root, mode: 'production', appType: 'custom', logLevel: 'error', server: { middlewareMode: true, open: false, ws: false } });
const { default: App, notices } = await vite.ssrLoadModule('/src/App.jsx');
const { storageKey } = await vite.ssrLoadModule('/src/hooks/useTheme.js');
const metas = {};
for (const { locale } of Object.values(routes)) metas[locale] ??= await vite.ssrLoadModule(`/src/locales/${locale}/meta.js`);
await vite.close();

const build = path.join(root, 'build');
const template = fs.readFileSync(path.join(build, 'index.html'), 'utf8');
// 소스 파일이 어떤 이름으로 빌드됐는지 적힌 목록
const manifest = readJson('build/.vite/manifest.json');
const entry = manifest['index.html'];
const titleFont = manifest['node_modules/@fontsource/poppins/files/poppins-latin-700-normal.woff2']?.file;
if (!titleFont) throw new Error('첫 화면의 Poppins 700 폰트를 찾을 수 없습니다.');
// 첫 화면에 쓰이는 작은 WOFF2 하나만 포함해 별도 폰트 요청을 없앤다.
const titleData = fs.readFileSync(path.join(build, titleFont), 'base64');
const firstStyles = fs.readFileSync(path.join(build, entry.css[0]), 'utf8')
  .replace(`/${titleFont}`, `data:font/woff2;base64,${titleData}`);
const styleLink = `<link rel="stylesheet" crossorigin href="/${entry.css[0]}">`;
if (!template.includes(styleLink) || !firstStyles.includes('data:font/woff2;base64,')) {
  throw new Error('첫 화면 스타일 또는 글꼴을 HTML에 포함할 수 없습니다.');
}
fs.copyFileSync(path.join(root, 'node_modules/@fontsource/poppins/LICENSE'), path.join(build, 'poppins-LICENSE.txt'));
// postbuild를 다시 실행해도 정적 안내문을 앱 템플릿으로 사용하지 않습니다.
if (!template.includes('id="root"')) {
  throw new Error('앱 템플릿이 없습니다. npm run build를 실행해 주세요.');
}

// 기본 주소와 GitHub Pages의 404 응답에는 앱 코드와 개인 프로필을 포함하지 않습니다.
const notice = template
  .replace(/<script\b[^>]*><\/script>/gi, '')
  .replace(/<link\b[^>]*rel="(?:manifest|modulepreload)"[^>]*>/gi, '')
  .replace(/<noscript>.*?<\/noscript>/gi, '')
  .replace('<div id="root"></div>', '<main class="access_notice"><h1>전달받은 링크를 통해 접근할 수 있습니다.</h1></main>');
if (!notice.includes('class="access_notice"') || /<script\b/i.test(notice)) {
  throw new Error('접속 안내 페이지 생성에 실패했습니다.');
}
fs.writeFileSync(path.join(build, 'index.html'), notice);
fs.writeFileSync(path.join(build, '404.html'), notice);

function portfolioTemplate(route) {
  const markup = renderToString(createElement(StaticRouter, { location: route }, createElement(App)));
  if (!markup.includes('class="myname"')) throw new Error('첫 화면을 생성하지 못했습니다.');
  return template
    .replace(styleLink, () => `<style>${firstStyles}</style>`)
    .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);
}

// 이력서 파일은 앱 스크립트를 실행한 뒤에야 요청하므로, HTML을 읽을 때 함께 받게 한다.
function getResumeFiles(locale) {
  const scripts = new Set();
  const styles = new Set();
  const collect = source => {
    const { file, imports = [], css = [] } = manifest[source];
    if (file === entry.file || scripts.has(file)) return;
    scripts.add(file);
    css.forEach(style => styles.add(style));
    imports.forEach(collect);
  };
  collect('src/pages/Resume.jsx');
  collect(`src/locales/${locale}/index.js`);
  return { scripts: [...scripts], styles: [...styles] };
}

// 저장한 선택이나 기기 설정에 맞춰, 이력서가 나타나기 전부터 같은 배경을 보여 준다.
const loadingTheme = `<script>(function(){var t;try{t=localStorage.getItem('${storageKey}')}catch(e){}` +
  "if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';" +
  'document.documentElement.dataset.loadingTheme=t})()</script>';

function resumeTemplate(locale) {
  const { scripts, styles } = getResumeFiles(locale);
  const preloads = styles.map(file => `<link rel="preload" as="style" crossorigin href="/${file}">`)
    .concat(scripts.map(file => `<link rel="modulepreload" crossorigin href="/${file}">`))
    .join('');
  return template
    .replace(styleLink, () => loadingTheme + styleLink + preloads)
    .replace('<div id="root"></div>', `<div id="root"><div class="access_notice" role="status">${notices[locale].loading}</div></div>` +
      '<noscript><style>.access_notice{display:none}</style></noscript>');
}

const getUrl = route => `${homepage}${route}/`;

// 같은 내용의 다른 언어 페이지를 서로 알려 준다.
function getAlternates(profile, key) {
  const translation = routes[profile.translation];
  if (!translation) return '';
  return [profile, translation]
    .map(({ locale, [key]: route }) => `<link rel="alternate" hreflang="${locale}" href="${getUrl(route)}">`)
    .join('');
}

// GitHub Pages와 링크 미리보기 봇은 각 경로의 첫 HTML을 읽는다.
for (const [id, profile] of Object.entries(routes)) {
  const meta = metas[profile.locale];
  for (const key of ['portfolio', 'resume']) {
    const route = profile[key];
    const title = meta.getTitle(profile.job, key);
    const description = key === 'resume' ? meta.getResumeDescription(profile.job) : meta.descriptions[id];
    if (!description) throw new Error(`${id}의 페이지 설명이 없습니다.`);
    const dir = path.join(build, route);
    const page = key === 'portfolio' ? portfolioTemplate(route) : resumeTemplate(profile.locale);
    const html = page
      .replace('<html lang="ko">', `<html lang="${profile.locale}">`)
      .replace(/(<meta property="og:locale" content=")[^"]*"/, `$1${meta.ogLocale}"`)
      .replace(/<noscript>.*?<\/noscript>/, `<noscript>${meta.noscript}</noscript>`)
      .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
      .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*"/g, `$1${description}"`)
      .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${title}"`)
      .replace('</head>', `<meta property="og:url" content="${getUrl(route)}">` +
        `<meta property="og:image" content="${homepage}/ogThumb.png">` +
        `<meta property="og:image:alt" content="${meta.imageAlt}">${getAlternates(profile, key)}</head>`);
    if (/접속 안내|전달받은 링크/.test(html)) throw new Error(`${route}의 제목이나 설명을 바꾸지 못했습니다.`);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html);
  }
}

// 빌드 과정에서만 쓰는 목록이므로 배포하지 않는다.
fs.rmSync(path.join(build, '.vite'), { recursive: true });
