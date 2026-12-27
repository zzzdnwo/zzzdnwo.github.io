import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import Spline from '@splinetool/react-spline';
import HeroBackground from './HeroBackground';
import useMediaQuery from '../hooks/useMediaQuery';

jest.mock('../hooks/useMediaQuery');
// Spline exposes ESM exports that CRA's Jest resolver cannot resolve directly.
jest.mock('@splinetool/react-spline', () => ({
  __esModule: true,
  default: jest.fn(() => <canvas data-testid="spline-scene" />),
}), { virtual: true });

beforeEach(() => {
  Spline.mockClear();
  useMediaQuery.mockReturnValue(false);
  Spline.mockImplementation(() => <canvas data-testid="spline-scene" />);
});

async function loadScene() {
  const { rerender, unmount } = render(<HeroBackground visible />);
  const canvas = await screen.findByTestId('spline-scene');
  const app = {
    isStopped: false,
    stop: jest.fn(() => { app.isStopped = true; }),
    play: jest.fn(() => { app.isStopped = false; }),
  };
  act(() => Spline.mock.calls[0][0].onLoad(app));
  return { app, canvas, rerender, unmount };
}

test('loads the scene over a persistent static background', async () => {
  const { app, canvas, rerender } = await loadScene();
  expect(screen.getByText('', { selector: '.main_bg' })).toBeInTheDocument();
  rerender(<HeroBackground visible={false} />);
  expect(app.stop).toHaveBeenCalledTimes(1);
  expect(canvas).not.toBeVisible();
  rerender(<HeroBackground visible />);
  expect(app.play).toHaveBeenCalledTimes(1);
  expect(screen.getByTestId('spline-scene')).toBe(canvas);
  expect(screen.getByText('', { selector: '.main_bg' })).toBeInTheDocument();
});

test('탭으로 돌아와도 첫 화면 밖에서는 3D 재생을 중지하고 제거 후에는 이벤트에 반응하지 않는다', async () => {
  const { app, rerender, unmount } = await loadScene();
  const hidden = jest.spyOn(document, 'hidden', 'get');
  try {
    hidden.mockReturnValue(true);
    fireEvent(document, new Event('visibilitychange'));
    expect(app.stop).toHaveBeenCalledTimes(1);

    rerender(<HeroBackground visible={false} />);
    hidden.mockReturnValue(false);
    fireEvent(document, new Event('visibilitychange'));
    expect(app.play).not.toHaveBeenCalled();
    rerender(<HeroBackground visible />);
    expect(app.play).toHaveBeenCalledTimes(1);
    unmount();
    hidden.mockReturnValue(true);
    fireEvent(document, new Event('visibilitychange'));
    expect(app.stop).toHaveBeenCalledTimes(1);
  } finally {
    hidden.mockRestore();
  }
});

test('shows the mobile scene unless reduced motion is requested', async () => {
  useMediaQuery.mockImplementation((query) => query === '(max-width: 768px)');
  const { rerender } = render(<HeroBackground visible />);
  expect(await screen.findByTestId('spline-scene')).toBeInTheDocument();

  useMediaQuery.mockReturnValue(true);
  rerender(<HeroBackground visible />);
  expect(screen.queryByTestId('spline-scene')).not.toBeInTheDocument();
  expect(screen.getByText('', { selector: '.main_bg' })).toBeInTheDocument();
});

test('keeps the background and page content when the scene fails', async () => {
  const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
  Spline.mockImplementation(() => { throw new Error('Scene could not load'); });

  try {
    const { rerender } = render(
      <><HeroBackground visible /><h1>신우재 포트폴리오</h1></>
    );
    await waitFor(() => expect(consoleError).toHaveBeenCalled());
    expect(screen.getByRole('heading', { name: '신우재 포트폴리오' })).toBeInTheDocument();
    expect(screen.getByText('', { selector: '.main_bg' })).toBeInTheDocument();
    expect(screen.queryByText(/문제가 발생했습니다/)).not.toBeInTheDocument();
    expect(screen.queryByTestId('spline-scene')).not.toBeInTheDocument();
    const failedRenderCount = Spline.mock.calls.length;
    rerender(<><HeroBackground visible={false} /><h1>신우재 포트폴리오</h1></>);
    rerender(<><HeroBackground visible /><h1>신우재 포트폴리오</h1></>);
    expect(Spline).toHaveBeenCalledTimes(failedRenderCount);
  } finally {
    consoleError.mockRestore();
    Spline.mockImplementation(() => <canvas data-testid="spline-scene" />);
  }
});
