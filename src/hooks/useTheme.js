import { useState } from 'react';
import useMediaQuery from './useMediaQuery';

const storageKey = 'resume-theme';

// 브라우저 설정에 따라 저장소를 쓸 수 없을 때도 화면은 정상으로 표시한다.
function getSavedTheme() {
  try {
    const theme = window.localStorage.getItem(storageKey);
    return ['light', 'dark'].includes(theme) ? theme : null;
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    window.localStorage.setItem(storageKey, theme);
  } catch {
    // 저장하지 못하면 이번 방문에서만 유지한다.
  }
}

// 직접 고르기 전에는 기기의 화면 설정을 따르고, 고른 뒤에는 다음 방문에도 유지한다.
export default function useTheme() {
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  const [selected, setSelected] = useState(getSavedTheme);
  const theme = selected ?? (prefersDark ? 'dark' : 'light');

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setSelected(next);
    saveTheme(next);
  }

  return { theme, toggleTheme };
}
