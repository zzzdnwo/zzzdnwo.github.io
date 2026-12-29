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

test('언어를 바꿔 글 길이와 위치가 함께 달라져도 고정 메뉴를 숨기지 않는다', async () => {
  const height = jest.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(5000);
  const originalY = window.scrollY;
  const { result } = renderHook(usePageNavigation);
  for (const ref of Object.values(result.current.refs)) {
    ref.current = { getBoundingClientRect: () => ({ top: window.scrollY < 1100 ? 900 : -900 }) };
  }
  try {
    height.mockReturnValue(5400);
    window.scrollY = 1200;
    fireEvent.scroll(window);
    await waitFor(() => expect(result.current.activeSection).toBe('contact'));
    expect(result.current.showGnb).toBe(true);
    window.scrollY = 1300;
    fireEvent.scroll(window);
    await waitFor(() => expect(result.current.showGnb).toBe(false));
  } finally {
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
