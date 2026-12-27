import React from 'react';
import ProjectAccordion from './ProjectAccordion';
import ProjectGallery from './ProjectGallery';
import projectDetails from '../data/projectDetails';
import prioritize from '../data/prioritize';

export default function ProjectDetail({ project }) {
  const detail = projectDetails[project.id];
  const sections = detail.sections.map(section => ({
    ...section,
    items: prioritize(section.items, project.focus),
  }));
  const hasScreens = detail.screens?.length > 0;

  return (
    <article className="project_detail">
      <h2>
        {project.summary || detail.summary.map((line, index) => (
          <React.Fragment key={line}>
            {index > 0 && <br />}
            {line}
          </React.Fragment>
        ))}
        <hr />
      </h2>

      <section>
        <h3>📍 프로젝트 설명</h3>
        <ul>
          {detail.description.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className="skillCont">
        <h3>🛠️ 기술 스택</h3>
        <div className="flexBox">
          {detail.stacks.map((item) => (
            <span key={item.name} className={`item ${item.category}`}>{item.name}</span>
          ))}
        </div>
      </section>

      <ProjectAccordion sections={sections} />
      {hasScreens && <ProjectGallery screens={detail.screens} showHeading />}
    </article>
  );
}
