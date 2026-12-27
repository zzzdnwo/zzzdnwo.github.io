import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import ThreeBackground from './ThreeBackground';
import useMediaQuery from '../hooks/useMediaQuery';
import { createScene } from './hero/createScene';

jest.mock('../hooks/useMediaQuery');
jest.mock('./hero/createScene', () => ({ createScene: jest.fn() }));

beforeEach(() => {
  useMediaQuery.mockReturnValue(false);
  createScene.mockReset();
});

test('화면 밖에서는 초기화를 미루고 스크롤이나 탭 전환 후 같은 장면을 이어서 재생한다', async () => {
  const scene = { play: jest.fn(), stop: jest.fn(), dispose: jest.fn() };
  createScene.mockReturnValue(scene);
  const hidden = jest.spyOn(document, 'hidden', 'get').mockReturnValue(false);
  try {
    const { rerender, unmount } = render(<ThreeBackground visible={false} />);
    expect(createScene).not.toHaveBeenCalled();
    rerender(<ThreeBackground visible />);
    await waitFor(() => expect(scene.play).toHaveBeenCalledTimes(1));
    const canvas = createScene.mock.calls[0][0];
    expect(canvas).toBeVisible();
    hidden.mockReturnValue(true);
    fireEvent(document, new Event('visibilitychange'));
    expect(scene.stop).toHaveBeenCalledTimes(1);
    expect(canvas).not.toBeVisible();
    rerender(<ThreeBackground visible={false} />);
    hidden.mockReturnValue(false);
    fireEvent(document, new Event('visibilitychange'));
    expect(scene.play).toHaveBeenCalledTimes(1);
    rerender(<ThreeBackground visible />);
    expect(scene.play).toHaveBeenCalledTimes(2);
    expect(createScene).toHaveBeenCalledTimes(1);
    expect(canvas).toBeVisible();
    unmount();
    expect(scene.dispose).toHaveBeenCalledTimes(1);
  } finally {
    hidden.mockRestore();
  }
});

test('모션 감소 설정을 바꾸면 정적 배경을 유지하고 3D 리소스를 해제한다', async () => {
  const scene = { play: jest.fn(), stop: jest.fn(), dispose: jest.fn() };
  createScene.mockReturnValue(scene);
  useMediaQuery.mockReturnValue(true);
  const { rerender } = render(<ThreeBackground visible />);
  expect(createScene).not.toHaveBeenCalled();
  useMediaQuery.mockReturnValue(false);
  rerender(<ThreeBackground visible />);
  await waitFor(() => expect(scene.play).toHaveBeenCalled());
  useMediaQuery.mockReturnValue(true);
  rerender(<ThreeBackground visible />);
  expect(scene.dispose).toHaveBeenCalledTimes(1);
  expect(screen.getByText('', { selector: '.main_bg' })).toBeInTheDocument();
});

test('WebGL 초기화 실패 시에도 정적 배경과 본문을 표시한다', async () => {
  const error = jest.spyOn(console, 'error').mockImplementation(() => {});
  createScene.mockImplementation(() => { throw new Error('No WebGL'); });
  try {
    render(<><ThreeBackground visible /><h1>SHIN WOO JAE</h1></>);
    await waitFor(() => expect(error).toHaveBeenCalledWith('ErrorBoundary caught', expect.any(Error), expect.anything()));
    expect(screen.getByRole('heading')).toHaveTextContent('SHIN WOO JAE');
    expect(screen.getByText('', { selector: '.main_bg' })).toBeInTheDocument();
  } finally {
    error.mockRestore();
  }
});
