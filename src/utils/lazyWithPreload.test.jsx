import { Suspense } from 'react';
import { act, render, screen } from '@testing-library/react';
import lazyWithPreload from './lazyWithPreload';

const Detail = ({ title }) => <p>{title}</p>;

test('미리 불러온 컴포넌트는 대체 화면 없이 바로 표시한다', async () => {
  const Preloadable = lazyWithPreload(() => Promise.resolve({ default: Detail }));
  await act(async () => Preloadable.preload());
  render(<Suspense fallback={<p>로딩</p>}><Preloadable title="상세" /></Suspense>);
  expect(screen.getByText('상세')).toBeInTheDocument();
  expect(screen.queryByText('로딩')).not.toBeInTheDocument();
});

test('미리 불러오지 않았거나 실패했으면 표시할 때 다시 불러온다', async () => {
  const load = jest.fn()
    .mockRejectedValueOnce(new Error('offline'))
    .mockResolvedValue({ default: Detail });
  const Preloadable = lazyWithPreload(load);
  await act(async () => Preloadable.preload());
  render(<Suspense fallback={<p>로딩</p>}><Preloadable title="상세" /></Suspense>);
  expect(screen.getByText('로딩')).toBeInTheDocument();
  expect(await screen.findByText('상세')).toBeInTheDocument();
  expect(load).toHaveBeenCalledTimes(2);
});
