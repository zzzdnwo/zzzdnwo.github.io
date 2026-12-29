import { workItems } from '../data/homeSections';
import Button from './Button';
import Carousel from './Carousel';
import ExperienceCard from './ExperienceCard';
import ProjectCard from './ProjectCard';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import { useLocale } from '../locales/LocaleContext';

export default function WorkSection({
  profile, isMobile, refs, activeSection, onNavigate, onOpen, onPreload,
}) {
  const { navigation, carousel } = useLocale().messages;
  const { stacks, projects, experiences } = profile;
  const stackAniRef = useRevealOnScroll({ threshold: 0.06 });
  const projectAniRef = useRevealOnScroll({ threshold: 0.06 });
  const expAniRef = useRevealOnScroll({ threshold: 0.06 });

  return (
    <section className="work">
      <nav className="work_nav" aria-label={navigation.work}>
        {workItems.map(({ id, label }) => (
          <Button
            key={id}
            id={id}
            className={activeSection === id ? 'on' : ''}
            aria-current={activeSection === id ? 'location' : undefined}
            onClick={() => onNavigate(id)}
          >
            {isMobile && id === 'stack' ? 'Stack' : label}
          </Button>
        ))}
      </nav>
      <div className="work_right">
        <div className="stack_cont" ref={refs.stack}>
          <h2 className="sr-only">Tech Stack</h2>
          <div className="stack_ani" ref={stackAniRef}>
            <ul className="stack_list">
              {stacks.map((stack) => (
                <li key={stack.id} className={`stack_item ${stack.id}`}>
                  <h3 className="stack_title">{stack.title}</h3>
                  <div className="stack_skill">
                    {stack.item?.map((item) => <span key={item} className="skill">{item}</span>)}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="project_cont" ref={refs.project}>
          <h2 className="sr-only">Project</h2>
          <div className="project_ani" ref={projectAniRef}>
            <Carousel
              className="project_slider_wrap"
              label={carousel.projects}
              isMobile={isMobile}
              items={projects}
              renderItem={project => (
                <ProjectCard key={project.id} project={project} onOpen={onOpen} onPreload={onPreload} />
              )}
            />
          </div>
        </div>
        <div className="exp_cont" ref={refs.exp}>
          <h2 className="sr-only">Experience</h2>
          <div className="exp_ani" ref={expAniRef}>
            <Carousel
              className="exp_slider_wrap"
              listClassName="exp_list"
              label={carousel.experiences}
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
