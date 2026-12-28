import { startTransition, useEffect, useState } from 'react';

export default function useDeferredContent() {
  const [loadContent, setLoadContent] = useState(false);

  // 제목을 먼저 그린 뒤 본문과 한글 폰트를 불러온다. 입력은 본문 렌더링보다 우선한다.
  useEffect(() => {
    if (loadContent) return;
    const load = () => startTransition(() => setLoadContent(true));
    if (!window.PerformanceObserver?.supportedEntryTypes?.includes('paint')) {
      load();
      return;
    }
    const observer = new PerformanceObserver(list => {
      if (list.getEntriesByName('first-contentful-paint').length) load();
    });
    observer.observe({ type: 'paint', buffered: true });
    // 숨겨진 탭처럼 페인트가 지연되는 상황에서도 본문을 준비한다.
    const timer = window.setTimeout(load, 350);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [loadContent]);

  return loadContent;
}
