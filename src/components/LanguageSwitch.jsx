import routes from '../data/routes.json';
import { useLocale } from '../locales/LocaleContext';
import { preloadLocale } from '../locales/loadLocale';
import Button from './Button';
import '../assets/scss/_language.scss';

const languages = [
  { locale: 'ko', label: 'KO', name: '한국어' },
  { locale: 'en', label: 'EN', name: 'English' },
];

// 번역이 있는 페이지에서만 같은 페이지의 다른 언어로 이동하는 링크를 표시한다.
export default function LanguageSwitch({ profile, page, className = '' }) {
  const { messages } = useLocale();
  const translation = routes[profile.translation];
  if (!translation) return null;
  const paths = { [profile.locale]: profile[page], [translation.locale]: translation[page] };

  return (
    <div className={`language ${className}`} role="group" aria-label={messages.language}>
      {languages.map(({ locale, label, name }) => (
        <Button
          key={locale}
          to={paths[locale]}
          lang={locale}
          hrefLang={locale}
          aria-label={`${name} (${label})`}
          aria-current={locale === profile.locale ? 'true' : undefined}
          onPointerEnter={() => preloadLocale(locale)}
          onFocus={() => preloadLocale(locale)}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
