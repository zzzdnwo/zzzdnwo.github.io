import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import Carousel from './Carousel';
import useMediaQuery from '../hooks/useMediaQuery';

const items = [
  { id: 'one', title: '첫 카드' },
  { id: 'two', title: '두 번째 카드' },
  { id: 'three', title: '마지막 카드' },
];

const originalMatchMedia = window.matchMedia;

afterEach(() => {
  if (originalMatchMedia) window.matchMedia = originalMatchMedia;
  else delete window.matchMedia;
});

function ResponsiveCarousel() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  return (
    <Carousel
      isMobile={isMobile}
      label="프로젝트"
      items={items}
      renderItem={item => <li key={item.id}>{item.title}</li>}
    />
  );
}

function setupSlider({ reduceMotion = false } = {}) {
  const mobile = new EventTarget();
  mobile.matches = true;
  window.matchMedia = query => query === '(max-width: 768px)'
    ? mobile
    : { matches: reduceMotion && query === '(prefers-reduced-motion: reduce)' };
  function setMobile(matches) {
    mobile.matches = matches;
    fireEvent(mobile, Object.assign(new Event('change'), { matches }));
  }
  render(<ResponsiveCarousel />);
  const list = screen.getByRole('list');
  const cards = screen.getAllByRole('listitem');
  // jsdom에 없는 카드 위치를 지정합니다. 가운데 정렬 시 첫 카드의 시작점도 달라집니다.
  function setLayout(start, gap) {
    cards.forEach((card, index) => {
      Object.defineProperty(card, 'offsetLeft', { configurable: true, value: start + gap * index });
    });
  }
  setLayout(40, 300);
  list.scrollTo = jest.fn();
  return { list, setLayout, setMobile };
}

const expectPosition = number => waitFor(() =>
  expect(screen.getByRole('status')).toHaveTextContent(`프로젝트 3개 중 ${number}번째`));

test('모션 감소 설정에서는 이전과 다음 버튼 모두 애니메이션 없이 이동한다', async () => {
  const { list } = setupSlider({ reduceMotion: true });
  fireEvent.click(screen.getByRole('button', { name: '다음 프로젝트' }));
  expect(list.scrollTo).toHaveBeenCalledWith({ left: 300, behavior: 'auto' });

  list.scrollLeft = 600;
  fireEvent.scroll(list);
  await expectPosition(3);
  fireEvent.click(screen.getByRole('button', { name: '이전 프로젝트' }));
  expect(list.scrollTo).toHaveBeenLastCalledWith({ left: 300, behavior: 'auto' });
});

test('키보드로 양 끝에 도달하면 사라지는 화살표에서 남은 화살표로 포커스가 이동한다', async () => {
  const { list } = setupSlider();
  const next = screen.getByRole('button', { name: '다음 프로젝트' });
  next.focus();
  list.scrollLeft = 300;
  fireEvent.scroll(list);
  await expectPosition(2);
  expect(next).toHaveFocus();
  list.scrollLeft = 600;
  fireEvent.scroll(list);
  await waitFor(() => expect(screen.getByRole('button', { name: '이전 프로젝트' })).toHaveFocus());
  list.scrollLeft = 0;
  fireEvent.scroll(list);
  await waitFor(() => expect(screen.getByRole('button', { name: '다음 프로젝트' })).toHaveFocus());
});

test('회전으로 카드 간격이 바뀌거나 모바일로 돌아오면 현재 스크롤 위치를 기준으로 선택한다', async () => {
  const { list, setLayout, setMobile } = setupSlider();
  list.scrollLeft = 580;
  fireEvent.scroll(list);
  await expectPosition(3);

  setLayout(80, 550);
  fireEvent(window, new Event('resize'));
  await expectPosition(2);

  setMobile(false);
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
  expect(screen.getAllByRole('listitem')).toHaveLength(items.length);
  list.scrollLeft = 0;
  setMobile(true);
  await expectPosition(1);
  expect(screen.queryByRole('button', { name: '이전 프로젝트' })).not.toBeInTheDocument();
});
