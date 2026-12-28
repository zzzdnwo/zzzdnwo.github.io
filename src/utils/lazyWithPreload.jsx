import { lazy, useState } from 'react';

// 미리 불러온 컴포넌트는 Suspense를 거치지 않고 바로 그린다.
// React.lazy만 사용하면 모듈이 준비돼 있어도 처음 열 때 대체 화면이 약 0.3초 유지된다.
export default function lazyWithPreload(load) {
  let Loaded = null;
  const loadComponent = () => load().then(module => {
    Loaded = module.default;
    return module;
  });
  const Lazy = lazy(loadComponent);

  function Preloadable(props) {
    // 표시하는 동안 로딩이 끝나도 컴포넌트를 바꾸지 않아 내부 상태를 유지한다.
    const [Component] = useState(() => Loaded ?? Lazy);
    return <Component {...props} />;
  }

  Preloadable.preload = () => {
    loadComponent().catch(() => {});
  };
  return Preloadable;
}
