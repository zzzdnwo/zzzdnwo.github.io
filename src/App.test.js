import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import stacks from './data/stacks';
import { resumeSkills } from './data/experiences';
import useMediaQuery from './hooks/useMediaQuery';

jest.mock('./components/ThreeBackground', () => () => null);
jest.mock('./hooks/useMediaQuery');

beforeEach(() => {
  useMediaQuery.mockReturnValue(false);
});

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
])('%s에서 직무별 순서와 전체 기술 목록을 유지한다', async (path, resume, job, project, experience, stack) => {
  const { unmount } = renderPage(path);
  const hero = await screen.findByRole('heading', { level: 1 }, { timeout: 5000 });
  expect(hero).toHaveTextContent(path === '/portfolio' ? /^SHIN WOO JAE$/ : /웹퍼블리셔/);
  await screen.findByText(stack, {}, { timeout: 5000 });
  const stackList = screen.getAllByRole('list').find(list => within(list).queryByText(stack));
  expect(within(stackList).getAllByRole('listitem')[0]).toHaveTextContent(stack);
  for (const skill of stacks.flatMap(group => group.item)) {
    expect(within(stackList).getByText(skill)).toBeInTheDocument();
  }
  expect(screen.getAllByRole('button', { name: /자세히 보기/ })[0]).toHaveAccessibleName(new RegExp(`^${project} .*자세히 보기$`));
  const link = screen.getByRole('link', { name: '이력서 열기' });
  expect(link).toHaveAttribute('href', resume);
  unmount();

  renderPage(resume);
  expect(await screen.findByText(job, {}, { timeout: 5000 })).toBeInTheDocument();
  expect(screen.getAllByRole('heading', { level: 3 })[1]).toHaveTextContent(experience);
  const skillList = screen.getAllByRole('list').find(list => within(list).queryByText('HTML5'));
  for (const skill of resumeSkills) {
    expect(within(skillList).getByText(skill)).toBeInTheDocument();
  }
  expect(screen.getByRole('link', { name: /포트폴리오/ })).toHaveAttribute('href', path.replace(/\/$/, ''));
});

async function openBoardDetail(path) {
  renderPage(path);
  const card = await screen.findByRole('button', { name: /^뉴젠보드 .*자세히 보기$/ });
  card.focus();
  fireEvent.click(card);
  const detail = screen.getByRole('dialog', { name: '뉴젠보드' });
  await within(detail).findByRole('heading', { level: 2 }, { timeout: 3000 });
  return { card, detail };
}

test.each([
  ['/portfolio', 'React + TypeScript'],
  ['/publisher', 'SCSS'],
])('%s의 뉴젠보드 상세에서 공통 UI와 상태 관리 사례의 순서만 달라진다', async (path, keyword) => {
  const { card, detail } = await openBoardDetail(path);
  const dialog = within(detail);
  expect(dialog.getByRole('heading', { level: 2 })).toHaveTextContent(keyword);
  const buttons = dialog.getAllByRole('button');
  const ui = dialog.getByRole('button', { name: '공통 UI 컴포넌트 개발' });
  const state = dialog.getByRole('button', { name: '전역 상태 관리 구조 구축 (Zustand)' });
  expect(buttons.indexOf(ui) < buttons.indexOf(state)).toBe(path === '/publisher');

  const link = dialog.getByRole('link', { name: /뉴젠보드 사이트 열기/ });
  expect(link).toHaveAttribute('href', 'https://board.newzensolution.co.kr/common');
  expect(link).toHaveAttribute('target', '_blank');
  fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
  expect(link).toHaveFocus();
  fireEvent.keyDown(document, { key: 'Tab' });
  expect(buttons[0]).toHaveFocus();
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(card).toHaveFocus();
});

test('확대 화면에서 키보드로 탐색하고 닫으면 상세와 카드로 차례로 돌아온다', async () => {
  const overflow = document.body.style.overflow;
  const { card, detail } = await openBoardDetail('/portfolio');
  const dialog = within(detail);
  const preview = dialog.getByRole('button', { name: '로그인 확대 보기' });
  preview.focus();
  fireEvent.click(preview);
  const close = dialog.getByRole('button', { name: '확대 화면 닫기' });
  expect(close).toHaveFocus();
  fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
  expect(dialog.getByRole('button', { name: '다음 작업 화면' })).toHaveFocus();
  fireEvent.keyDown(document, { key: 'Tab' });
  expect(close).toHaveFocus();

  fireEvent.keyDown(document, { key: 'ArrowLeft' });
  const video = dialog.getByLabelText('PDF 다운로드 시연 영상');
  fireEvent.keyDown(video, { key: 'ArrowRight' });
  expect(video).toBeInTheDocument();
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(video).not.toBeInTheDocument();
  expect(preview).toHaveFocus();
  expect(document.body.style.overflow).toBe('hidden');
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(card).toHaveFocus();
  expect(document.body.style.overflow).toBe(overflow);
});

test('모바일 상세에서 본문을 눌러도 유지되고 배경을 누르면 원래 카드로 돌아온다', async () => {
  useMediaQuery.mockImplementation(query => query === '(max-width: 768px)');
  const { card, detail } = await openBoardDetail('/portfolio');
  fireEvent.mouseDown(within(detail).getByRole('heading', { level: 2 }));
  expect(detail).toBeInTheDocument();
  fireEvent.mouseDown(detail);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(card).toHaveFocus();
});

test('IntersectionObserver가 없어도 인터뷰, 프로젝트, 경력이 표시된다', async () => {
  renderPage('/portfolio');
  await screen.findByText('Interview');
  for (const section of ['qna_ani', 'project_ani', 'exp_ani']) {
    expect(screen.getByText((_, element) => element.classList.contains(section))).toHaveClass('show');
  }
});

test.each(['프로젝트', '경력'])('모바일 %s 이동 시 해당 목록의 선택 표시와 화살표만 바뀐다', async label => {
  useMediaQuery.mockImplementation(query => query === '(max-width: 768px)');
  renderPage('/portfolio');
  await screen.findByLabelText(`${label} 슬라이드 선택`);
  const cardRole = label === '프로젝트' ? 'button' : 'table';
  const slider = screen.getAllByRole('list').find(list =>
    list.classList.contains('slider') && within(list).queryAllByRole(cardRole).length > 0
  );
  const cards = within(slider).getAllByRole('listitem').filter(item => within(item).queryByRole(cardRole));
  const dots = within(screen.getByLabelText(`${label} 슬라이드 선택`)).getAllByRole('button');
  const other = label === '프로젝트' ? '경력' : '프로젝트';
  const otherDots = within(screen.getByLabelText(`${other} 슬라이드 선택`)).getAllByRole('button');
  // jsdom에는 레이아웃이 없으므로 카드 간격과 부모 기준의 시작 위치를 지정합니다.
  cards.forEach((item, index) => {
    Object.defineProperty(item, 'offsetLeft', { value: 20 + 320 * index });
  });
  slider.scrollTo = jest.fn();
  const first = dots[0];
  const last = dots[dots.length - 1];
  fireEvent.click(screen.getByRole('button', { name: `다음 ${label}` }));
  expect(slider.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ left: 320 }));

  // Shift+Tab 등으로 마지막 카드로 이동한 경우 scrollend 없이도 동기화됩니다.
  slider.scrollLeft = 320 * (cards.length - 1);
  fireEvent.scroll(slider);
  await waitFor(() => expect(last).toHaveAttribute('aria-current', 'true'));
  expect(screen.queryByRole('button', { name: `다음 ${label}` })).not.toBeInTheDocument();
  expect(first).not.toHaveAttribute('aria-current');
  expect(otherDots[0]).toHaveAttribute('aria-current', 'true');

  slider.scrollLeft = 0;
  fireEvent(slider, new Event('scrollend'));
  await waitFor(() => expect(first).toHaveAttribute('aria-current', 'true'));
  expect(screen.queryByRole('button', { name: `이전 ${label}` })).not.toBeInTheDocument();
});

test.each(['/', '/projects', '/unknown'])('%s에서는 링크 없이 접속 안내만 표시한다', path => {
  renderPage(path);
  expect(screen.getByRole('heading')).toHaveTextContent('전달받은 링크를 통해 접근할 수 있습니다.');
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
});
