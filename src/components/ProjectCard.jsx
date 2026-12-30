import { useRef } from 'react';
import { useLocale } from '../locales/LocaleContext';
import Button from './Button';

const thumbnails = import.meta.glob('../assets/images/optimized/*-card-*.webp', { eager: true, import: 'default' });
const getThumbnail = (id, width) => thumbnails[`../assets/images/optimized/${id}-card-${width}.webp`];

export default function ProjectCard({ project, onOpen, onPreload }) {
  const { messages } = useLocale();
  const startedInGap = useRef(false);
  const thumbnail = getThumbnail(project.id, 640);
  const largeThumbnail = getThumbnail(project.id, 1200);

  function handlePointerDown(event) {
    // 모바일 브라우저가 카드 밖의 터치를 가까운 버튼의 클릭으로 보정할 수 있습니다.
    const { left, right } = event.currentTarget.getBoundingClientRect();
    startedInGap.current = event.clientX < left || event.clientX >= right;
  }

  function handleClick(event) {
    if (event.detail > 0 && startedInGap.current) return;
    onOpen(project);
  }

  return (
    <li className="project-item">
      <Button
        className="project_trigger"
        onMouseEnter={onPreload}
        onPointerDown={handlePointerDown}
        onClick={handleClick}
        onFocus={onPreload}
      >
        <span className="project_wrap">
          <span className="project_thumbnail">
            <img
              src={thumbnail}
              srcSet={`${thumbnail} 640w, ${largeThumbnail} 1200w`}
              sizes="(max-width: 768px) 78vw, (max-width: 1440px) 45vw, min(33vw, 560px)"
              alt=""
              loading="lazy"
              decoding="async"
            />
          </span>
          <span className="project_details">
            <span className="project_title">{project.title}</span>
            <span className="project_label">{project.label}</span>
            <span className="project_tag">
              {project.tag?.map((tag) => <span key={tag} className="tag">{tag}</span>)}
            </span>
            <span className="project_period">{project.period}</span>
          </span>
        </span>
        <span className="sr-only">{messages.project.open}</span>
        <span className="project_actions" aria-hidden="true">
          <span className="por">
            <span className="project_action_title">{project.title}</span>
            <span className="project_action_icon" />
          </span>
        </span>
      </Button>
    </li>
  );
}
