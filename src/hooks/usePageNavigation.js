import { createRef, useEffect, useMemo, useState } from 'react';
import { sectionIds } from '../data/homeSections';
import { getScrollBehavior } from '../utils/motion';
import watchViewport, { isAtPageEnd } from '../utils/watchViewport';

export default function usePageNavigation() {
  const refs = useMemo(() => Object.fromEntries(sectionIds.map(id => [id, createRef()])), []);
  const [showGnb, setShowGnb] = useState(true);
  const [activeSection, setActiveSection] = useState('main');
  const [gnbTheme, setGnbTheme] = useState('dark');

  useEffect(() => {
    let lastY = window.scrollY;
    let lastHeight = document.documentElement.scrollHeight;

    function update() {
      const y = window.scrollY;
      const height = document.documentElement.scrollHeight;
      // 언어를 바꿔 글 길이가 달라지면 읽던 위치로 다시 맞추므로, 직접 스크롤한 것으로 보지 않는다.
      if (y !== lastY && height === lastHeight) setShowGnb(y <= 0 || y < lastY);
      lastY = y;
      lastHeight = height;

      // 짧은 연락처 영역은 페이지 끝에서도 기준선에 닿지 않을 수 있습니다.
      const atEnd = y > 0 && isAtPageEnd();
      const trigger = Math.max(100, window.innerHeight * 0.35);
      let current = 'main';
      for (const id of sectionIds) {
        const rect = refs[id].current?.getBoundingClientRect();
        if (!rect) continue;
        if (rect.top <= trigger) current = id;
        // 메뉴 색상은 활성 섹션과 별개로 고정 메뉴 바로 아래의 배경에 맞춥니다.
        if (id === 'about') setGnbTheme(rect.top <= 50 && rect.bottom > 50 ? 'light' : 'dark');
      }
      setActiveSection(atEnd ? 'contact' : current);
    }

    return watchViewport(update, sectionIds.map(id => refs[id].current).filter(Boolean));
  }, [refs]);

  function scrollToSection(id) {
    const behavior = getScrollBehavior();
    if (id === 'main') window.scrollTo({ top: 0, behavior });
    else refs[id]?.current?.scrollIntoView({ behavior, block: 'start' });
  }

  return { refs, activeSection, gnbTheme, showGnb, scrollToSection };
}
