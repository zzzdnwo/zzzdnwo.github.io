const publishingWork = [
  {
    id: 'nzHome', title: '대표 홈페이지', label: '스크롤 인터랙션과 마이크로사이트 제작',
    period: '2020.12 - 2025.10 · 상시 운영',
    tag: ['반응형', '인터랙션', 'SEO'],
    summary: '대표 홈페이지에서 섹션이 나타나는 시점과 숫자가 올라가는 시점을 맞췄습니다. 자료실은 원본 비율을 유지하면서 휠로 이미지를 확대할 수 있게 만들었습니다.',
    focus: ['scroll-interaction', 'gallery', 'seo', 'scroll-timing', 'magnify'],
    experience: {
      title: '대표 홈페이지 · 제품별 마이크로사이트',
      achievement: '홈페이지의 스크롤 인터랙션과 이미지 자료실을 구현하고 제품별 소개 사이트를 제작·운영했습니다.',
      roles: [
        { title: '메인 화면의 등장 효과와 카운트업', details: ['스크롤 효과가 의도한 시점과 어긋나는 구간을 찾아 Waypoints의 실행 기준을 요소별로 조정했습니다.'] },
        { title: '이미지 자료실', details: ['Magnify를 확장해 이미지 비율 유지, 휠 확대, 태그 저장 기능을 구현했습니다.'] },
        { title: '웹 품질 점검', details: ['Lighthouse로 성능·접근성·SEO를 점검하고 이미지와 마크업을 개선했습니다.'] },
        { title: '이미지 다운로드', details: ['Ajax로 이미지를 내려받을 때 한글 파일명이 깨지는 문제를 인코딩 처리로 해결했습니다.'] },
      ],
      skills: ['HTML5, CSS3, JavaScript', 'AOS, Waypoints, CountUp.js, Magnify', 'Lighthouse, Zeplin, Ajax'],
    },
  },
  {
    id: 'zReport', label: '웹 리포트 편집 화면 퍼블리싱',
    tag: ['SCSS', '공통 UI', 'Zeplin'],
    summary: '사내 리포트 프로그램의 작성·편집·조회 화면을 웹으로 옮겼습니다. 텍스트와 스크립트를 편집하는 화면에서 반복되는 패널, 입력 요소, 버튼의 스타일을 공통으로 관리했습니다.',
    focus: ['web-ui', 'common-ui', 'ui-alignment'],
    experience: {
      title: '제트리포트 · 웹 리포트 에디터 퍼블리싱',
      achievement: '기존 프로그램의 편집 도구를 웹 화면에 맞게 배치하고 작성·수정·조회 화면의 스타일을 통일했습니다.',
      roles: [
        { title: '편집 화면 구성', details: ['Zeplin 시안을 바탕으로 텍스트와 스크립트 편집 화면을 패널 단위로 나누어 구현했습니다.'] },
        { title: '반복 요소 공통화', details: ['버튼과 입력 요소, 모달에 공통 스타일을 적용해 편집 화면마다 일관된 형태로 표시했습니다.'] },
        { title: '데이터 연동 협업', details: ['백엔드 개발자와 API 응답 구조를 확인하며 새 기능의 표시 방식을 조율하고 Jira로 수정 사항을 관리했습니다.'] },
      ],
      skills: ['SCSS 기반 공통 스타일', 'Zeplin 시안 검토, Jira 이슈 관리, Git 버전 관리'],
    },
  },
  {
    id: 'bizbooks', label: '운영 화면 리뉴얼과 그리드 스타일링',
    tag: ['CSS3', 'Toast Grid', '운영'],
    summary: '세무 업무 화면에 긴 데이터가 들어오면 레이아웃이 깨지는 문제를 수정했습니다. 표 안에 선택 메뉴와 버튼을 넣고 여러 화면에서 쓸 수 있도록 그리드 스타일을 정리했습니다.',
    focus: ['renewal', 'grid', 'layout', 'grid-tooltip'],
    experience: {
      title: '비즈북스 · 세무 플랫폼 UI 리뉴얼',
      achievement: '신규 메뉴에 기존 화면의 UI 패턴을 적용하고 데이터 길이에 따라 표와 레이아웃이 깨지는 문제를 개선했습니다.',
      roles: [
        { title: '그리드 스타일과 셀 인터랙션', details: ['Toast Grid에 공통 스타일을 적용하고 셀 안의 버튼과 선택 메뉴에 맞춰 툴팁 위치를 조정했습니다.'] },
        { title: '운영 화면 유지보수', details: ['리뉴얼 시안에 맞춰 화면을 재구성하고 긴 데이터가 들어올 때 레이아웃이 흐트러지는 부분의 CSS를 수정했습니다.'] },
        { title: '재무·통계 데이터 시각화', details: ['데이터의 특성에 맞춰 차트 유형을 선택하고 Chart.js로 재무 정보와 통계를 시각화했습니다.'] },
      ],
      skills: ['HTML5, CSS3, JavaScript', 'Toast Grid, Chart.js, Zeplin'],
    },
  },
  {
    id: 'beyond', label: 'PC·모바일 차트와 표의 반응형 배치',
    tag: ['반응형', 'SCSS', 'Chart.js'],
    summary: 'PC에서 한눈에 보이던 재무 차트와 표가 모바일에서는 읽기 어려웠습니다. 화면 폭에 따라 배치를 바꾸고 차트 안의 수치와 기준선도 시안에 맞춰 조정했습니다.',
    focus: ['dashboard-ui', 'responsive', 'responsive-report', 'chart-customization'],
    experience: {
      title: '비욘드 재무보고서 · 반응형 대시보드',
      achievement: 'PC 중심의 재무보고서를 작은 화면에서도 읽을 수 있도록 차트와 표의 구성을 바꿨습니다.',
      roles: [
        { title: '화면 폭에 따른 정보 배치', details: ['SCSS로 해상도에 따라 차트와 데이터 표의 레이아웃을 조정했습니다.'] },
        { title: '차트 안의 수치와 기준선', details: ['CSS로 제어하기 어려운 캔버스 안의 라벨과 기준선은 Chart.js 플러그인으로 구현했습니다.'] },
        { title: '재무 데이터 조회와 출력', details: ['업체나 기준 연월을 바꾸면 REST API로 받은 JSON 데이터를 가공해 차트와 표를 갱신했습니다. 인쇄용 보고서는 OZReport와 연동했습니다.'] },
      ],
      skills: ['반응형 레이아웃, SCSS', 'Chart.js 데이터 라벨과 기준선', 'REST API, JSON, OZReport'],
    },
  },
  {
    id: 'nzBoard', label: '계층형 메뉴와 공통 UI 스타일링',
    tag: ['SCSS', 'React', 'Zeplin'],
    summary: '프로그램 매뉴얼을 탐색하는 4단계 메뉴와 글 편집 화면을 구현했습니다. 드롭다운과 대화상자처럼 반복되는 UI는 컴포넌트별로 SCSS를 정리했습니다.',
    focus: ['tree-menu', 'common-ui', 'menu-selection'],
    experience: {
      title: '뉴젠보드 · 매뉴얼 사이트 UI 리뉴얼',
      achievement: '계층형 메뉴와 매뉴얼 편집 화면을 구현하고 여러 페이지에서 사용하는 UI의 스타일을 통일했습니다.',
      roles: [
        { title: '공통 컴포넌트 스타일링', details: ['Zeplin 시안을 기반으로 드롭다운, 대화상자, 탭을 구현하고 컴포넌트별로 SCSS를 분리했습니다.'] },
        { title: '매뉴얼 탐색과 편집 화면', details: ['4단계 카테고리 메뉴를 구성하고 CKEditor의 툴바와 한글 UI를 적용했습니다.'] },
        { title: '메뉴 선택 상태 관리', details: ['React와 TypeScript로 메뉴를 구현하고 검색 결과에서 매뉴얼로 이동할 때 해당 항목이 선택되도록 Zustand로 메뉴 상태를 관리했습니다.'] },
        { title: '매뉴얼 관리 기능', details: ['매뉴얼 등록·수정·삭제 기능을 REST API와 연동하고 변경한 내용을 화면에 반영했습니다.'] },
      ],
      skills: ['SCSS, Zeplin, CKEditor 5', 'React, TypeScript, Zustand, REST API'],
    },
  },
  {
    id: 'portfolio', label: 'Figma 시안 구현과 키보드 탐색',
    tag: ['Figma', 'SCSS', '접근성'],
    summary: 'Figma 시안을 바탕으로 프로젝트 목록을 PC에서는 카드 그리드로, 모바일에서는 가로 슬라이드로 구현했습니다. 작업 화면은 키보드로 열고 방향키로 넘길 수 있습니다.',
    focus: ['figma-collaboration', 'responsive-ui', 'interaction-accessibility'],
  },
];

export default publishingWork;
