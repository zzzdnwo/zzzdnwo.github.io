// 브라우저 탭 제목과 빌드할 때 만드는 HTML의 메타 정보에 함께 사용한다.
const pages = { portfolio: '포트폴리오', resume: '이력서' };
export const getTitle = (job, page) => `신우재 | ${job} ${pages[page]}`;

export const descriptions = {
  frontend: '신우재의 프론트엔드 개발 경험을 소개합니다. React와 TypeScript로 구현한 매뉴얼 검색, 상태 관리, API 연동과 데이터 시각화 사례를 담았습니다.',
  publisher: '웹퍼블리셔 신우재의 대표 홈페이지, 리포트 에디터, 반응형 대시보드 작업을 소개합니다. 화면별 마크업, 인터랙션과 레이아웃 개선 과정을 담았습니다.',
};
export const getResumeDescription = job => `신우재의 ${job} 이력서입니다. 기술 스택과 경력, 프로젝트별 역할 및 성과를 확인하세요.`;
export const imageAlt = '신우재 포트폴리오 대표 이미지';
export const ogLocale = 'ko_KR';
export const noscript = '이 포트폴리오를 보려면 브라우저에서 JavaScript를 활성화해 주세요.';
