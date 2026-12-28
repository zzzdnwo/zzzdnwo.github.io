import { menuItems } from '../data/homeSections';
import Button from './Button';

export default function HeaderNavigation({ activeSection, gnbTheme, showGnb, onNavigate }) {
  return (
    <div className="gnbInitWrap">
      <div className={`gnb ${showGnb ? 'show' : 'hide'} ${gnbTheme}`}>
        <div className="gnb_inner">
          <Button className="logo" onClick={() => onNavigate('main')} aria-label="메인으로 이동" />
          <nav className="menu" aria-label="주요 탐색">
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
    </div>
  );
}
