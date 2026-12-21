import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import stacks from './data/stacks';
import { resumeSkills } from './data/experiences';

jest.mock('./components/HeroBackground', () => () => null);
jest.mock('./hooks/useMediaQuery', () => () => false);

function renderPage(path) {
  return render(
    <MemoryRouter
      initialEntries={[path]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </MemoryRouter>
  );
}

test.each([
  ['/portfolio', '/resume', '프론트엔드 개발자', '포트폴리오 사이트', '뉴젠보드', 'Frontend Development'],
  ['/publisher/', '/publisher/resume', '웹퍼블리셔', '대표 홈페이지', '대표 홈페이지', 'Markup & Styling'],
])('%s에서 직무별 순서와 전체 기술 목록을 유지한다', (path, resume, job, project, experience, stack) => {
  const home = renderPage(path);
  const hero = screen.getByRole('heading', { level: 1 });
  expect(hero).toHaveTextContent(path === '/portfolio' ? /^SHIN WOO JAE$/ : /웹퍼블리셔/);
  const stackList = screen.getByText(stack).closest('ul');
  expect(stackList.firstElementChild).toHaveTextContent(stack);
  for (const skill of stacks.flatMap(group => group.item)) {
    expect(within(stackList).getByText(skill)).toBeInTheDocument();
  }
  expect(screen.getAllByRole('button', { name: /자세히 보기/ })[0]).toHaveAccessibleName(`${project} 자세히 보기`);
  const link = screen.getByRole('link', { name: '이력서 열기' });
  expect(link).toHaveAttribute('href', resume);
  home.unmount();

  renderPage(resume);
  expect(screen.getByText(job)).toBeInTheDocument();
  expect(screen.getAllByRole('heading', { level: 3 })[1]).toHaveTextContent(experience);
  const skillList = screen.getByText('HTML5').closest('ul');
  for (const skill of resumeSkills) {
    expect(within(skillList).getByText(skill)).toBeInTheDocument();
  }
  expect(screen.getByRole('link', { name: /포트폴리오/ })).toHaveAttribute('href', path.replace(/\/$/, ''));
});

test.each([
  ['/portfolio', 'React + TypeScript'],
  ['/publisher', 'SCSS'],
])('%s의 뉴젠보드 상세에서 공통 UI와 상태 관리 사례의 순서만 달라진다', async (path, keyword) => {
  renderPage(path);
  const card = screen.getByRole('button', { name: '뉴젠보드 자세히 보기' });
  card.focus();
  await act(async () => {
    fireEvent.click(card);
    // 실제 지연 로딩 모듈이 준비된 뒤 React가 상세 화면을 렌더링할 때까지 기다립니다.
    await import('./components/ProjectDetail');
  });
  const dialog = within(screen.getByRole('dialog', { name: '뉴젠보드' }));
  expect(dialog.getByRole('heading', { level: 2 })).toHaveTextContent(keyword);
  const buttons = dialog.getAllByRole('button');
  const ui = dialog.getByRole('button', { name: '공통 UI 컴포넌트 개발' });
  const state = dialog.getByRole('button', { name: '전역 상태 관리 구조 구축 (Zustand)' });
  expect(buttons.indexOf(ui) < buttons.indexOf(state)).toBe(path === '/publisher');

  const link = dialog.getByRole('link', { name: /뉴젠보드 사이트 열기/ });
  fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
  expect(link).toHaveFocus();
  fireEvent.keyDown(document, { key: 'Tab' });
  expect(buttons[0]).toHaveFocus();
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(card).toHaveFocus();
});

test.each(['/', '/projects', '/unknown'])('%s에서는 링크 없이 접속 안내만 표시한다', path => {
  renderPage(path);
  expect(screen.getByRole('heading')).toHaveTextContent('전달받은 링크를 통해 접근할 수 있습니다.');
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
});
