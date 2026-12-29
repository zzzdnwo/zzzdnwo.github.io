import { useLocale } from '../locales/LocaleContext';
import Button from './Button';

const icons = {
  // 누르면 바뀔 화면을 아이콘으로 표시한다.
  light: <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />,
  dark: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
};

export default function ThemeToggle({ theme, onToggle }) {
  const { showTheme } = useLocale().messages.resume;
  const next = theme === 'dark' ? 'light' : 'dark';

  return (
    <Button className="theme_toggle" onClick={onToggle} aria-label={showTheme[next]} title={showTheme[next]}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {icons[next]}
      </svg>
    </Button>
  );
}
