// id는 상세·경력 데이터, 카드 이미지 파일명, 상세 상단 색상을 연결하는 이름으로도 사용한다.
const projects = [
  {
    id: 'portfolio',
    title: '포트폴리오 사이트',
    label: '개인 포트폴리오 웹사이트 구축',
    tag: ['반응형', 'React', 'AI', 'Figma'],
    period: '개인 프로젝트 (구축 완료 · 지속 개선)',
    member: '프론트엔드 1명 · UI/UX 디자이너 1명 협업',
  },
  {
    id: 'nzBoard',
    title: '뉴젠보드',
    label: '프로그램 매뉴얼 사이트 리뉴얼 프로젝트',
    tag: ['반응형', 'React', 'TypeScript', '관리자'],
    period: '2025.06 - 2025.10',
    member: '4인(프론트 1명, 백엔드 1명, 디자이너 1명, DBA 1명)',
    goUrl: 'https://board.newzensolution.co.kr/common',
  },
  {
    id: 'zReport',
    title: '제트리포트',
    label: '리포트 툴 웹 페이지 화 프로젝트',
    tag: ['반응형', 'UI 전반 퍼블리싱', 'Jira'],
    period: '2024.09 - 2025.01',
    member: '5인(프론트 1명, 백엔드 3명, 디자이너 1명)',
  },
  {
    id: 'beyond',
    title: '비욘드 재무보고서',
    label: '업체 재무 데이터 대시보드 프로젝트',
    tag: ['반응형', '데이터 시각화'],
    period: '2024.06 - 2024.09',
    member: '6인(프론트 1명, 백엔드 2명, 시스템 설계자 2명, 디자이너 1명)',
    goUrl: 'https://beyond.bizbooks.kr/beyondReport?b=1278187131&s=202312',
  },
  {
    id: 'bizbooks',
    title: '비즈북스',
    label: '세무 비즈니스 플랫폼 프로젝트',
    tag: ['반응형', '데이터 시각화'],
    period: '2021.06 - 2025.10',
    member: '7인(프론트 1명, 백엔드 2명, 풀스택 2명, 디자이너 2명)',
    goUrl: 'https://bizbooks.kr/t',
  },
  {
    id: 'nzHome',
    title: '홈페이지 유지보수',
    label: '대표 홈페이지 및 마이크로사이트 운영·리뉴얼',
    tag: ['반응형', '인터랙션', 'SEO'],
    period: '재직 기간 전반 (상시 신규 제작 및 유지보수)',
    member: '5인(프론트 2명, 백엔드 1명, 디자이너 2명)',
    goUrl: 'https://newzensolution.co.kr/',
  },
];

export default projects;
