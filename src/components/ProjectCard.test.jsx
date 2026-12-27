import { fireEvent, render, screen } from '@testing-library/react';
import ProjectCard from './ProjectCard';

const project = {
  id: 'sample',
  file: 'nzBoard',
  title: '샘플 프로젝트',
  label: '프로젝트 설명',
  period: '2026.01',
  tag: ['React'],
};

test('프로젝트 카드의 어느 영역을 눌러도 상세 열기 동작은 한 번만 실행된다', () => {
  const onOpen = jest.fn();
  const onPreload = jest.fn();

  render(
    <ul>
      <ProjectCard project={project} onOpen={onOpen} onPreload={onPreload} />
    </ul>,
  );

  const thumbnail = screen.getByAltText(project.title);
  expect(thumbnail).toHaveAttribute('src', 'nzBoard-card-640.webp');
  expect(thumbnail).toHaveAttribute('srcset', 'nzBoard-card-640.webp 640w, nzBoard-card-1200.webp 1200w');
  fireEvent.click(screen.getByRole('button', { name: '샘플 프로젝트 자세히 보기' }));

  expect(onOpen).toHaveBeenCalledTimes(1);
  expect(onOpen).toHaveBeenCalledWith(project);
});

test('여백에서 시작한 터치가 카드 클릭으로 보정돼도 열리지 않고 키보드와 카드 터치는 동작한다', () => {
  const onOpen = jest.fn();
  render(
    <ul>
      <ProjectCard project={project} onOpen={onOpen} onPreload={jest.fn()} />
    </ul>,
  );
  const button = screen.getByRole('button');
  button.getBoundingClientRect = () => ({ left: 43, right: 350 });

  for (const clientX of [39, 354]) {
    fireEvent(button, new MouseEvent('pointerdown', { bubbles: true, clientX }));
    fireEvent.click(button, { detail: 1, clientX: clientX < 43 ? 46 : 347 });
  }
  expect(onOpen).not.toHaveBeenCalled();

  fireEvent.click(button, { detail: 0 });
  expect(onOpen).toHaveBeenCalledTimes(1);
  fireEvent(button, new MouseEvent('pointerdown', { bubbles: true, clientX: 150 }));
  fireEvent.click(button, { detail: 1, clientX: 150 });
  expect(onOpen).toHaveBeenCalledTimes(2);
});
