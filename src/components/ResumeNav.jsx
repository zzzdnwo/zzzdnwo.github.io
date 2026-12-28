import { useEffect, useState } from 'react';
import watchViewport, { isAtPageEnd } from '../utils/watchViewport';

const sections = [
  ['intro', '소개'],
  ['skills', '기술'],
  ['career', '경력'],
  ['projects', '프로젝트'],
  ['certifications', '자격증 · 링크'],
];

export default function ResumeNav() {
  const [active, setActive] = useState(sections[0][0]);

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id));
    function update() {
      const visible = targets.filter(el => el.getBoundingClientRect().top <= 100);
      const current = isAtPageEnd() ? targets[targets.length - 1] : visible[visible.length - 1];
      setActive(current?.id || targets[0].id);
    }

    return watchViewport(update);
  }, []);

  return (
    <nav className="resume_nav" aria-label="이력서 목차">
      {sections.map(([id, label]) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{label}</a>
      ))}
      <a className="resume_top" href="#resume-top" aria-label="맨 위로">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M5 12l7-7 7 7M12 5v15" />
        </svg>
      </a>
    </nav>
  );
}
