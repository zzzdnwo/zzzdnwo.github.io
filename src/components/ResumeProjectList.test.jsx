import { act, fireEvent, render, screen } from '@testing-library/react';
import ResumeProjectList from './ResumeProjectList';
import experiences from '../data/experiences';

test('이력서 프로젝트 목록은 전달받은 데이터로 제목, 성과, 역할을 렌더링한다', () => {
  render(
    <ResumeProjectList
      experiences={[{
        id: 1,
        title: '데이터 기반 프로젝트',
        period: '2026.01',
        resumeAchievement: '이력서용 성과',
        roles: [{ title: '1. 구조 개선', details: ['공통 데이터로 렌더링'] }],
      }]}
    />,
  );

  expect(screen.getByText('데이터 기반 프로젝트')).toBeInTheDocument();
  expect(screen.getByText('이력서용 성과')).toBeInTheDocument();
  expect(screen.getByText('구조 개선')).toBeInTheDocument();
  expect(screen.getByText('공통 데이터로 렌더링')).toBeInTheDocument();
});

test('이력서에서 작업 화면을 펼쳐 확대하고 닫으면 미리보기로 돌아온다', async () => {
  render(<ResumeProjectList experiences={experiences} />);
  const toggle = screen.getByRole('button', { name: /비즈북스.*작업 화면 보기/ });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByRole('img')).not.toBeInTheDocument();
  await act(async () => {
    fireEvent.click(toggle);
    await import('./ResumeGallery');
  });
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  const preview = screen.getByRole('button', { name: '상담관리 확대 보기' });
  preview.focus();
  fireEvent.click(preview);
  expect(screen.getByRole('dialog')).toHaveAccessibleName('상담관리 확대 보기');
  expect(document.body.style.overflow).toBe('hidden');
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(document.body.style.overflow).toBe('');
  expect(preview).toHaveFocus();
  fireEvent.click(toggle);
  expect(screen.queryByRole('img')).not.toBeInTheDocument();
});
