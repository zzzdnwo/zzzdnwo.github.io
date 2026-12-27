import { useRef } from 'react';
import Button from './Button';

export default function ProjectCard({ project, onOpen, onPreload }) {
  const startedInGap = useRef(false);
  const preloadProject = () => onPreload();
  const thumbnail = require(`../assets/images/optimized/${project.file}-card-640.webp`);
  const largeThumbnail = require(`../assets/images/optimized/${project.file}-card-1200.webp`);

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
        onMouseEnter={preloadProject}
        onPointerDown={handlePointerDown}
        onClick={handleClick}
        onFocus={preloadProject}
        aria-label={`${project.title} 자세히 보기`}
      >
        <span className="project_wrap">
          <span className="project_thumbnail">
            <img
              src={thumbnail}
              srcSet={`${thumbnail} 640w, ${largeThumbnail} 1200w`}
              sizes="(max-width: 768px) 78vw, (max-width: 1440px) 45vw, min(33vw, 560px)"
              alt={project.title}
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
        <span className="project_actions" aria-hidden="true">
          <span className="por">
            <span className="project_action_title">{project.title}</span>
            <span className="project_action_icon">자세히보기</span>
          </span>
        </span>
      </Button>
    </li>
  );
}
