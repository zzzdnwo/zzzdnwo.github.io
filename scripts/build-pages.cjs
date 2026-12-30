const fs = require('node:fs');
const path = require('node:path');
const { createElement } = require('react');
const { renderToString } = require('react-dom/server');
const { StaticRouter } = require('react-router-dom/server');
const routes = require('../src/data/routes.json');
const { homepage } = require('../package.json');

// 브라우저와 같은 컴포넌트로 첫 화면을 생성한다. 본문과 WebGL은 브라우저에서만 로드한다.
require('@babel/register')({
  only: [path.resolve(__dirname, '../src')],
  presets: [['@babel/preset-react', { runtime: 'automatic' }]],
  plugins: ['@babel/plugin-transform-modules-commonjs'],
  cache: false,
});
const { default: App, notices } = require('../src/App');
const { storageKey } = require('../src/hooks/useTheme');

const build = path.resolve(__dirname, '../build');
const template = fs.readFileSync(path.join(build, 'index.html'), 'utf8');
const { files } = require('../build/asset-manifest.json');
const titleFont = files['static/media/poppins-latin-700-normal.woff2'];
if (!titleFont) throw new Error('첫 화면의 Poppins 700 폰트를 찾을 수 없습니다.');
// 첫 화면에 쓰이는 작은 WOFF2 하나만 포함해 별도 폰트 요청을 없앤다.
const titleData = fs.readFileSync(path.join(build, titleFont), 'base64');
const firstStyles = fs.readFileSync(path.join(build, files['main.css']), 'utf8')
  .replace(titleFont, `data:font/woff2;base64,${titleData}`);
const styleLink = `<link href="${files['main.css']}" rel="stylesheet">`;
if (!template.includes(styleLink) || !firstStyles.includes('data:font/woff2;base64,')) {
  throw new Error('첫 화면 스타일 또는 글꼴을 HTML에 포함할 수 없습니다.');
}
fs.copyFileSync(require.resolve('@fontsource/poppins/LICENSE'), path.join(build, 'poppins-LICENSE.txt'));
// postbuild를 다시 실행해도 정적 안내문을 앱 템플릿으로 사용하지 않습니다.
if (!template.includes('id="root"')) {
  throw new Error('앱 템플릿이 없습니다. npm run build를 실행해 주세요.');
}

// 기본 주소와 GitHub Pages의 404 응답에는 앱 코드와 개인 프로필을 포함하지 않습니다.
const notice = template
  .replace(/<script\b[^>]*><\/script>/gi, '')
  .replace(/<link\b[^>]*rel="manifest"[^>]*>/gi, '')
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

// 이력서 파일은 앱 스크립트를 실행한 뒤에야 요청하므로, 빌드 결과에서 찾아 HTML을 읽을 때 함께 받게 한다.
const mainScript = fs.readFileSync(path.join(build, files['main.js']), 'utf8');
function getResumeFiles(locale) {
  const loader = mainScript.match(new RegExp(`\\b${locale}:\\(\\)=>(.+?)\\.then\\(`))?.[1] ?? '';
  const localeFiles = [...loader.matchAll(/\.e\((\d+)\)/g)]
    .map(([, id]) => Object.values(files).find(file => file.startsWith(`/static/js/${id}.`)));
  const list = [files['resume.css'], files['resume.js'], ...localeFiles];
  if (!localeFiles.length || list.includes(undefined)) throw new Error('이력서에 필요한 파일을 찾지 못했습니다.');
  return list;
}

// 저장한 선택이나 기기 설정에 맞춰, 이력서가 나타나기 전부터 같은 배경을 보여 준다.
const loadingTheme = `<script>(function(){var t;try{t=localStorage.getItem('${storageKey}')}catch(e){}` +
  "if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';" +
  'document.documentElement.dataset.loadingTheme=t})()</script>';

function resumeTemplate(locale) {
  const preloads = getResumeFiles(locale)
    .map(file => `<link rel="preload" as="${file.endsWith('.css') ? 'style' : 'script'}" href="${file}">`)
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
  const meta = require(`../src/locales/${profile.locale}/meta`);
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
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html);
  }
}
