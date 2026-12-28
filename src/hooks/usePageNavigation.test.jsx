import { fireEvent, renderHook, waitFor } from '@testing-library/react';
import usePageNavigation from './usePageNavigation';

afterEach(() => jest.restoreAllMocks());

test('같은 위치에서도 화면 높이와 페이지 끝에 맞춰 활성 메뉴를 갱신한다', async () => {
  const { result } = renderHook(usePageNavigation);
  const top = { about: -1800, stack: -670, project: 333, exp: 1800, contact: 3490 };
  for (const [id, ref] of Object.entries(result.current.refs)) {
    ref.current = { getBoundingClientRect: () => ({ top: top[id] }) };
  }
  jest.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(5000);
  const originalHeight = window.innerHeight;
  const originalY = window.scrollY;
  try {
    window.innerHeight = 900;
    window.scrollY = 1000;
    fireEvent.scroll(window);
    await waitFor(() => expect(result.current.activeSection).toBe('stack'));
    window.innerHeight = 1000;
    fireEvent.resize(window);
    await waitFor(() => expect(result.current.activeSection).toBe('project'));
    window.scrollY = 4000;
    top.contact = 620;
    fireEvent.scroll(window);
    await waitFor(() => expect(result.current.activeSection).toBe('contact'));
  } finally {
    window.innerHeight = originalHeight;
    window.scrollY = originalY;
  }
});

test('모션 감소 설정에서는 섹션 이동과 맨 위 이동을 즉시 처리한다', () => {
  const { result } = renderHook(usePageNavigation);
  const original = window.matchMedia;
  window.matchMedia = () => ({ matches: true });
  const scrollIntoView = jest.fn();
  const scrollTo = jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
  try {
    result.current.refs.exp.current = { scrollIntoView };
    result.current.scrollToSection('exp');
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'auto', block: 'start' });
    result.current.scrollToSection('main');
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'auto' });
  } finally {
    window.matchMedia = original;
  }
});
