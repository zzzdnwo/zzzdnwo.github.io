import { createRef } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { email } from '../data/contact';
import ContactSection from './ContactSection';

test('연락처가 가까워질 때만 배경을 적용하고 관찰을 종료한다', () => {
  const original = window.IntersectionObserver;
  const observer = { observe: vi.fn(), disconnect: vi.fn() };
  window.IntersectionObserver = vi.fn(function Observer() { return observer; });
  try {
    const contactRef = createRef();
    render(<ContactSection contactRef={contactRef} />);
    const [notify] = window.IntersectionObserver.mock.calls[0];
    expect(observer.observe).toHaveBeenCalledWith(contactRef.current);
    act(() => notify([{ isIntersecting: false }]));
    expect(contactRef.current).not.toHaveClass('with_background');
    expect(observer.disconnect).not.toHaveBeenCalled();
    act(() => notify([{ isIntersecting: true }]));
    expect(contactRef.current).toHaveClass('with_background');
    expect(observer.disconnect).toHaveBeenCalledTimes(1);
  } finally {
    if (original) window.IntersectionObserver = original;
    else delete window.IntersectionObserver;
  }
});

test('자동 복사 실패 시 직접 복사할 주소를 안내하고 텍스트 선택을 방해하지 않는다', () => {
  const onCopy = vi.fn();
  render(<ContactSection contactRef={createRef()} copyStatus="error" onCopy={onCopy} />);
  const notice = screen.getByRole('status');
  expect(notice).toHaveTextContent('직접 복사해 주세요.');
  expect(notice).toHaveTextContent(email);

  const button = screen.getByRole('button', { name: `${email} 이메일 복사` });
  const selection = window.getSelection();
  selection.selectAllChildren(button);
  try {
    fireEvent.click(button, { detail: 1 });
    expect(onCopy).not.toHaveBeenCalled();
    fireEvent.click(button, { detail: 0 });
    expect(onCopy).toHaveBeenCalledTimes(1);
  } finally {
    selection.removeAllRanges();
  }
});
