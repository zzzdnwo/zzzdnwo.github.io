import { useEffect, useState } from 'react';

// 요소가 화면에 가까워지면 true가 되고 이후에는 바뀌지 않는다.
export default function useNearViewport(ref, rootMargin = '600px 0px') {
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!window.IntersectionObserver) {
      setNear(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return near;
}
