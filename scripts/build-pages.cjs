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
const App = require('../src/App').default;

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

// GitHub Pages와 링크 미리보기 봇은 각 경로의 첫 HTML을 읽는다.
const descriptions = {
  frontend: '신우재의 프론트엔드 개발 경험을 소개합니다. React와 TypeScript로 구현한 매뉴얼 검색, 상태 관리, API 연동과 데이터 시각화 사례를 담았습니다.',
  publisher: '웹퍼블리셔 신우재의 대표 홈페이지, 리포트 에디터, 반응형 대시보드 작업을 소개합니다. 화면별 마크업, 인터랙션과 레이아웃 개선 과정을 담았습니다.',
};
for (const [id, profile] of Object.entries(routes)) {
  for (const [key, label] of [['portfolio', '포트폴리오'], ['resume', '이력서']]) {
    const route = profile[key];
    const title = `신우재 | ${profile.job} ${label}`;
    const description = key === 'resume'
      ? `신우재의 ${profile.job} 이력서입니다. 기술 스택과 경력, 프로젝트별 역할 및 성과를 확인하세요.`
      : descriptions[id];
    const dir = path.join(build, route);
    const page = key === 'portfolio' ? portfolioTemplate(route) : template;
    const html = page
      .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
      .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*"/g, `$1${description}"`)
      .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${title}"`)
      .replace('</head>', `<meta property="og:url" content="${homepage}${route}/">` +
        `<meta property="og:image" content="${homepage}/ogThumb.png">` +
        '<meta property="og:image:alt" content="신우재 포트폴리오 대표 이미지"></head>');
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html);
  }
}
