const fs = require('node:fs');
const path = require('node:path');
const routes = require('../src/data/routes.json');
const { homepage } = require('../package.json');

const build = path.resolve(__dirname, '../build');
const template = fs.readFileSync(path.join(build, 'index.html'), 'utf8');

// GitHub Pages와 링크 미리보기 봇은 각 경로의 첫 HTML을 읽는다.
for (const profile of Object.values(routes)) {
  for (const [key, label] of [['portfolio', '포트폴리오'], ['resume', '이력서']]) {
    const route = profile[key];
    const title = `신우재 | ${profile.job} ${label}`;
    const description = key === 'resume'
      ? `신우재의 ${profile.job} 이력서입니다. 기술 스택과 경력, 프로젝트별 역할 및 성과를 확인하세요.`
      : profile.description;
    const dir = path.join(build, route);
    const html = template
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
