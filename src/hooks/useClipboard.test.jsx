import { act, fireEvent, render, screen } from '@testing-library/react';
import useClipboard from './useClipboard';

const originalClipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
const originalExecCommand = Object.getOwnPropertyDescriptor(document, 'execCommand');

afterEach(() => {
  jest.useRealTimers();
  if (originalClipboard) Object.defineProperty(navigator, 'clipboard', originalClipboard);
  else delete navigator.clipboard;
  if (originalExecCommand) Object.defineProperty(document, 'execCommand', originalExecCommand);
  else delete document.execCommand;
});

function ClipboardProbe() {
  const { copy, status } = useClipboard();
  return (
    <>
      <button type="button" onClick={() => copy('seosson@naver.com')}>복사</button>
      <output>{status}</output>
    </>
  );
}

test('클립보드 복사 성공 상태를 제공한다', async () => {
  const writeText = jest.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText },
  });

  render(<ClipboardProbe />);
  fireEvent.click(screen.getByRole('button', { name: '복사' }));

  expect(await screen.findByText('success')).toBeInTheDocument();
  expect(writeText).toHaveBeenCalledWith('seosson@naver.com');
});

test('클립보드 권한 거부 시 실패 상태를 제공한다', async () => {
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText: jest.fn().mockRejectedValue(new Error('denied')) },
  });
  render(<ClipboardProbe />);
  fireEvent.click(screen.getByRole('button', { name: '복사' }));
  expect(await screen.findByText('error')).toBeInTheDocument();
});

test.each([
  ['success', true, 2500],
  ['error', false, 10000],
])('Clipboard API가 없으면 대체 복사 후 임시 입력창과 %s 결과 안내를 정리한다', (status, copied, duration) => {
  jest.useFakeTimers();
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
  document.execCommand = jest.fn(() => copied);
  render(<ClipboardProbe />);
  fireEvent.click(screen.getByRole('button', { name: '복사' }));

  expect(document.execCommand).toHaveBeenCalledWith('copy');
  expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent(status);
  act(() => jest.advanceTimersByTime(duration - 1));
  expect(screen.getByRole('status')).toHaveTextContent(status);
  act(() => jest.advanceTimersByTime(1));
  expect(screen.getByRole('status')).toHaveTextContent('idle');
});
