import React from 'react';
import ProjectAccordion from './ProjectAccordion';
import ProjectGallery from './ProjectGallery';
import prioritize from '../data/prioritize';
import { useLocale } from '../locales/LocaleContext';

export default function ProjectDetail({ project, detail }) {
  const messages = useLocale().messages.project;
  const sections = detail.sections.map(section => ({
    ...section,
    items: prioritize(section.items, project.focus),
  }));
  const hasScreens = detail.screens?.length > 0;

  return (
    <article className="project_detail">
      <header>
        <h2>
          {project.summary || detail.summary.map((line, index) => (
            <React.Fragment key={line}>
              {index > 0 && <br />}
              {line}
            </React.Fragment>
          ))}
        </h2>
        <hr />
      </header>

      <section>
        <h3>📍 {messages.description}</h3>
        <ul>
          {detail.description.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className="skillCont">
        <h3>🛠️ {messages.stacks}</h3>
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
