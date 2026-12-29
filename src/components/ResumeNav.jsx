import { useEffect, useState } from 'react';
import { useLocale } from '../locales/LocaleContext';
import watchViewport, { isAtPageEnd } from '../utils/watchViewport';

const sectionIds = ['intro', 'skills', 'career', 'projects', 'certifications'];

export default function ResumeNav() {
  const { resume } = useLocale().messages;
  const [active, setActive] = useState(sectionIds[0]);

  useEffect(() => {
    const targets = sectionIds.map(id => document.getElementById(id));
    function update() {
      const visible = targets.filter(el => el.getBoundingClientRect().top <= 100);
      const current = isAtPageEnd() ? targets[targets.length - 1] : visible[visible.length - 1];
      setActive(current?.id || targets[0].id);
    }

    return watchViewport(update);
  }, []);

  return (
    <nav className="resume_nav" aria-label={resume.contents}>
      {sectionIds.map(id => (
        <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{resume.nav[id]}</a>
      ))}
      <a className="resume_top" href="#resume-top" aria-label={resume.top}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M5 12l7-7 7 7M12 5v15" />
        </svg>
      </a>
    </nav>
  );
}
