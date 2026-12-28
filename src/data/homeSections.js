// 작업 기록 안에서 이동하는 항목
export const workItems = [
  { id: 'stack', label: 'Tech Stack' },
  { id: 'project', label: 'Project' },
  { id: 'exp', label: 'Experience' },
];

// 상단 메뉴의 가운데 항목. Contact는 오른쪽 버튼으로 따로 표시한다.
export const menuItems = [
  { id: 'main', label: 'Main' },
  { id: 'about', label: 'About' },
  ...workItems,
];

// 화면에 놓인 순서와 같아야 현재 섹션을 올바르게 찾는다.
export const sectionIds = ['about', ...workItems.map(item => item.id), 'contact'];
