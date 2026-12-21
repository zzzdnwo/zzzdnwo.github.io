import { lazy, Suspense, useState } from 'react';
import ErrorBoundary from './ErrorBoundary';

const ResumeGallery = lazy(() => import('./ResumeGallery'));

function ProjectPreview({ project }) {
  // 최초로 펼칠 때만 로드하고 접는 동안에도 미리보기의 높이를 유지합니다.
  const [expanded, setExpanded] = useState(null);
  const galleryId = `screens-${project.id}`;
  const label = expanded ? '작업 화면 접기' : '작업 화면 보기';

  return (
    <div className="resume_preview">
      <button
        type="button"
        className="preview_toggle"
        aria-label={`${project.title} ${label}`}
        aria-expanded={!!expanded}
        aria-controls={galleryId}
        onClick={() => setExpanded(value => !value)}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <circle cx="9" cy="10" r="1.5" />
          <path d="M4 18l5-4 3 2 5-6 4 5" />
        </svg>
        {label}
      </button>
      <div id={galleryId} className="preview_panel" aria-hidden={!expanded} inert={!expanded}>
        <div className="preview_content">
          {expanded !== null && (
            <ErrorBoundary fallback={<p role="alert">작업 화면을 불러오지 못했습니다.</p>}>
              <Suspense fallback={<p role="status">작업 화면을 불러오는 중입니다.</p>}>
                <ResumeGallery projectId={project.id} />
              </Suspense>
            </ErrorBoundary>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ResumeProjectList({ experiences }) {
  return (
    <div className="project_list">
      {experiences.map((experience) => (
        <div key={experience.id} className="project_item" data-reveal>
          <h3 className="project_name">{experience.title}</h3>
          <p className="project_period">{experience.period}</p>
          <h4 className="project_result">{experience.resumeAchievement || experience.achievement}</h4>
          <ProjectPreview project={experience} />
          <hr />
          <ol className="project_role" data-reveal>
            {experience.roles.map((role) => (
              <li key={role.title}>
                <span>{role.title.replace(/^\d+\.\s*/, '')}</span>
                {role.details?.length > 0 && (
                  <ul>
                    {role.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
