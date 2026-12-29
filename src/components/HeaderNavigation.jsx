import { menuItems } from '../data/homeSections';
import { useLocale } from '../locales/LocaleContext';
import Button from './Button';
import LanguageSwitch from './LanguageSwitch';

export default function HeaderNavigation({ profile, activeSection, gnbTheme, showGnb, onNavigate }) {
  const { navigation } = useLocale().messages;

  return (
    <div className="gnbInitWrap">
      <div className={`gnb ${showGnb ? 'show' : 'hide'} ${gnbTheme}`}>
        <div className="gnb_inner">
          <Button className="logo" onClick={() => onNavigate('main')} aria-label={navigation.home} />
          <nav className="menu" aria-label={navigation.main}>
            {menuItems.map((item) => (
              <Button
                key={item.id}
                className={activeSection === item.id ? 'on' : ''}
                aria-current={activeSection === item.id ? 'location' : undefined}
                onClick={() => onNavigate(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </nav>
          <div className="right">
            <LanguageSwitch profile={profile} page="portfolio" />
            <Button
              className={activeSection === 'contact' ? 'contactBtn on' : 'contactBtn'}
              aria-current={activeSection === 'contact' ? 'location' : undefined}
              onClick={() => onNavigate('contact')}
            >
              Contact
            </Button>
          </div>
        </div>
      </div>
      {/* 모바일에서는 상단 메뉴를 숨기므로 첫 화면 오른쪽 위에 따로 표시한다. */}
      <LanguageSwitch className="on_hero" profile={profile} page="portfolio" />
    </div>
  );
}
