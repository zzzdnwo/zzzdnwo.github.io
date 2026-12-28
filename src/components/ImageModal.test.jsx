import { fireEvent, render, screen } from '@testing-library/react';
import ImageModal from './ImageModal';

test('시연 영상은 확대할 때만 로드하고 닫으면 제거한다', () => {
  const props = {
    images: [{ src: 'demo.mp4', thumbnail: 'demo.webp', label: '화면', isVideo: true }],
    setSelectedIndex: jest.fn(),
  };
  const { rerender } = render(<ImageModal {...props} selectedIndex={null} />);
  expect(screen.queryByLabelText('화면 영상')).not.toBeInTheDocument();
  rerender(<ImageModal {...props} selectedIndex={0} />);
  const video = screen.getByLabelText('화면 영상');
  expect(video).toHaveAttribute('src', 'demo.mp4');
  expect(video).toHaveAttribute('poster', 'demo.webp');
  rerender(<ImageModal {...props} selectedIndex={null} />);
  expect(video).not.toBeInTheDocument();
});

const images = [
  { src: 'first.png', thumbnail: 'first.png', label: '첫 번째 화면' },
  { src: 'second.png', thumbnail: 'second.png', label: '두 번째 화면' },
];

test('closes only the image viewer when Escape is pressed', () => {
  const setSelectedIndex = jest.fn();
  render(<ImageModal images={images} selectedIndex={0} setSelectedIndex={setSelectedIndex} />);

  expect(screen.getByRole('dialog', { name: '첫 번째 화면 확대 보기' })).toBeInTheDocument();
  fireEvent.keyDown(document, { key: 'Escape' });

  expect(setSelectedIndex).toHaveBeenCalledWith(null);
});

test('changes images with arrow controls', () => {
  const setSelectedIndex = jest.fn();
  render(<ImageModal images={images} selectedIndex={0} setSelectedIndex={setSelectedIndex} />);

  fireEvent.click(screen.getByRole('button', { name: '다음 작업 화면' }));

  const updateSelectedIndex = setSelectedIndex.mock.calls[0][0];
  expect(updateSelectedIndex(0)).toBe(1);
});

test('이미지를 불러오지 못하면 안내하고 다른 화면으로 넘길 수 있다', () => {
  const props = { images, setSelectedIndex: jest.fn() };
  const { rerender } = render(<ImageModal {...props} selectedIndex={0} />);
  expect(screen.getByRole('status')).toHaveTextContent('불러오는 중');
  fireEvent.error(screen.getByRole('img', { name: '첫 번째 화면 확대 이미지' }));
  expect(screen.getByRole('alert')).toHaveTextContent('이미지를 불러오지 못했습니다.');
  rerender(<ImageModal {...props} selectedIndex={1} />);
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(screen.getByRole('img', { name: '두 번째 화면 확대 이미지' })).toHaveAttribute('src', 'second.png');
  expect(screen.getByText('2 / 2')).toBeInTheDocument();
});
