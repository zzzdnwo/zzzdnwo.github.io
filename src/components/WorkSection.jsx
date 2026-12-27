import { useRef } from 'react';
import Button from './Button';
import Carousel from './Carousel';
import ExperienceCard from './ExperienceCard';
import ProjectCard from './ProjectCard';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import useWorkNavigation from '../hooks/useWorkNavigation';

export default function WorkSection({
  profile, isMobile, stackRef, projectRef, expRef, onOpen, onPreload,
}) {
  const { stacks, projects, experiences } = profile;
  const workRef = useRef(null);
  const stackAniRef = useRevealOnScroll({ threshold: 0.06 });
  const projectAniRef = useRevealOnScroll({ threshold: 0.06 });
  const expAniRef = useRevealOnScroll({ threshold: 0.06 });
  const { activeNav, scrollTo } = useWorkNavigation({ workRef, stackRef, projectRef, expRef });

  return (
    <section className="work" ref={workRef}>
      <nav className="work_nav" aria-label="작업 기록 탐색">
        <Button id="stack" className={activeNav === 'stack' ? 'on' : ''} onClick={() => scrollTo('stack')}>
          {isMobile ? 'Stack' : 'Tech Stack'}
        </Button>
        <Button id="project" className={activeNav === 'project' ? 'on' : ''} onClick={() => scrollTo('project')}>Project</Button>
        <Button id="exp" className={activeNav === 'exp' ? 'on' : ''} onClick={() => scrollTo('exp')}>Experience</Button>
      </nav>
      <div className="work_right">
        <div className="stack_cont" ref={stackRef}>
          <div className="stack_ani" ref={stackAniRef}>
            <ul className="stack_list">
              {stacks.map((stack) => (
                <li key={stack.id} className={`stack_item ${stack.id}`}>
                  <div className="stack_title">{stack.title}</div>
                  <div className="stack_skill">
                    {stack.item?.map((item) => <span key={item} className="skill">{item}</span>)}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="project_cont" ref={projectRef}>
          <div className="project_ani" ref={projectAniRef}>
            <Carousel
              className="project_slider_wrap"
              label="프로젝트"
              isMobile={isMobile}
              items={projects}
              renderItem={project => (
                <ProjectCard key={project.id} project={project} onOpen={onOpen} onPreload={onPreload} />
              )}
            />
          </div>
        </div>
        <div className="exp_cont" ref={expRef}>
          <div className="exp_ani" ref={expAniRef}>
            <Carousel
              className="exp_slider_wrap"
              listClassName="exp_list"
              label="경력"
              isMobile={isMobile}
              items={experiences}
              renderItem={experience => <ExperienceCard key={experience.id} experience={experience} />}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
