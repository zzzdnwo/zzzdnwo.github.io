import { fireEvent, render, screen, within } from '@testing-library/react';
import ResumeProjectList from './ResumeProjectList';
import experiences from '../data/experiences';
import LocaleContext from '../locales/LocaleContext';
import ko from '../locales/ko';

function renderList(items) {
  return render(
    <LocaleContext.Provider value={ko}><ResumeProjectList experiences={items} /></LocaleContext.Provider>
  );
}

test('이력서 프로젝트 목록은 전달받은 데이터로 제목, 성과, 역할을 렌더링한다', () => {
  renderList([{
    id: 1,
    title: '데이터 기반 프로젝트',
    period: '2026.01',
    resumeAchievement: '이력서용 성과',
    roles: [{ title: '1. 구조 개선', details: ['공통 데이터로 렌더링'] }],
  }]);

  expect(screen.getByText('데이터 기반 프로젝트')).toBeInTheDocument();
  expect(screen.getByText('이력서용 성과')).toBeInTheDocument();
  expect(screen.getByText('구조 개선')).toBeInTheDocument();
  expect(screen.getByText('공통 데이터로 렌더링')).toBeInTheDocument();
});

test('이력서에서 작업 화면을 펼쳐 확대하고 닫으면 미리보기로 돌아온다', async () => {
  renderList(experiences);
  const toggle = screen.getByRole('button', { name: /비즈북스.*작업 화면 보기/ });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByRole('img')).not.toBeInTheDocument();
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  const preview = await screen.findByRole('button', { name: /^상담관리\s*확대 보기$/ }, { timeout: 4000 });
  expect(within(preview).getByAltText('')).toHaveAttribute('src', expect.stringMatching(/bizbooks-preview-1\.webp$/));
  preview.focus();
  fireEvent.click(preview);
  expect(screen.getByRole('dialog')).toHaveAccessibleName('상담관리 확대 보기');
  expect(screen.getByAltText('상담관리 확대 이미지')).toHaveAttribute('src', expect.stringMatching(/bizbooks_screen1\.png$/));
  expect(document.body.style.overflow).toBe('hidden');
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(document.body.style.overflow).toBe('');
  expect(preview).toHaveFocus();
  fireEvent.click(toggle);
  expect(screen.queryByRole('img')).not.toBeInTheDocument();
});

test('작업 화면이 없는 경력도 안내를 확인하고 다시 접을 수 있다', async () => {
  renderList([{ ...experiences[0], id: 'no-screens' }]);
  const toggle = screen.getByRole('button', { name: /작업 화면 보기/ });
  fireEvent.click(toggle);
  expect(await screen.findByText('등록된 작업 화면이 없습니다.', {}, { timeout: 4000 })).toBeInTheDocument();
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
});
