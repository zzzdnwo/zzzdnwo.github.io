import { lazy, useCallback, useEffect, useLayoutEffect, Suspense, useRef, useState } from 'react';
import '../assets/scss/main.scss';
import '../assets/scss/detail.scss';
import ContactSection from '../components/ContactSection';
import ErrorBoundary from '../components/ErrorBoundary';
import ExperienceCarousel from '../components/ExperienceCarousel';
import HeaderNavigation from '../components/HeaderNavigation';
import HeroBackground from '../components/HeroBackground';
import Modal from '../components/Modal';
import ProjectCarousel from '../components/ProjectCarousel';
import Button from '../components/Button';
import { employmentHistory } from '../data/experiences';
import useClipboard from '../hooks/useClipboard';
import useHorizontalSlider from '../hooks/useHorizontalSlider';
import useMediaQuery from '../hooks/useMediaQuery';
import usePageNavigation from '../hooks/usePageNavigation';
import useRevealOnScroll from '../hooks/useRevealOnScroll';
import useWorkNavigation from '../hooks/useWorkNavigation';

const email = 'seosson@naver.com';
const loadDetail = () => import('../components/ProjectDetail');
const ProjectDetail = lazy(loadDetail);

function preload() {
  loadDetail().catch(() => {});
}

export default function Home({ profile }) {
  const { stacks, projects, qnaList, experiences } = profile;
  const [activeProject, setActiveProject] = useState(null);
  const closeProject = useCallback(() => setActiveProject(null), []);
  const [heroStart, setHeroStart] = useState(false);
  const [showSpline, setShowSpline] = useState(true);
  const { copy, status: copyStatus } = useClipboard();
  const isMobile = useMediaQuery('(max-width: 768px)');

  const heroRef = useRef(null);
  const workRef = useRef(null);
  const projectRef = useRef(null);
  const stackRef = useRef(null);
  const expRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);
  const qnaAniRef = useRevealOnScroll({ threshold: 0.12 });
  const stackAniRef = useRevealOnScroll({ threshold: 0.06 });
  const projectAniRef = useRevealOnScroll({ threshold: 0.06 });
  const expAniRef = useRevealOnScroll({ threshold: 0.06 });
  const { activeSection, gnbTheme, showGnb } = usePageNavigation({
    aboutRef, stackRef, projectRef, expRef, contactRef,
  });
  const { activeNav, scrollTo } = useWorkNavigation({ workRef, stackRef, projectRef, expRef });
  const projectSlider = useHorizontalSlider({ enabled: isMobile, itemCount: projects.length });
  const expSlider = useHorizontalSlider({ enabled: isMobile, itemCount: experiences.length });

  useLayoutEffect(() => {
    const hero = heroRef.current;
    let heroHeight;
    const updateSplineVisibility = () => setShowSpline(window.scrollY < heroHeight);
    const updateHeroSize = () => {
      // Safari can show the next section behind its translucent toolbar.
      const { width, height } = window.screen;
      if (isMobile && width === window.innerWidth && height > width && window.innerHeight > width) {
        hero.style.setProperty('--hero-screen-height', `${height}px`);
      } else {
        hero.style.removeProperty('--hero-screen-height');
      }
      heroHeight = hero.offsetHeight;
      updateSplineVisibility();
    };
    updateHeroSize();
    window.addEventListener('resize', updateHeroSize);
    window.addEventListener('scroll', updateSplineVisibility, { passive: true });
    return () => {
      window.removeEventListener('resize', updateHeroSize);
      window.removeEventListener('scroll', updateSplineVisibility);
    };
  }, [isMobile]);

  useEffect(() => {
    const timer = window.setTimeout(() => setHeroStart(true), 400);
    return () => window.clearTimeout(timer);
  }, []);

  function scrollToSection(section) {
    if (section === 'main') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (section === 'contact') {
      contactRef.current?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const sectionRefs = {
      about: aboutRef,
      stack: stackRef,
      project: projectRef,
      exp: expRef,
    };
    sectionRefs[section]?.current?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="mainCont">
      <HeaderNavigation
        activeSection={activeSection}
        gnbTheme={gnbTheme}
        showGnb={showGnb}
        onNavigate={scrollToSection}
      />
      <main ref={heroRef} className={heroStart ? 'hero_start' : ''}>
        <div className="pos">
          <HeroBackground visible={showSpline} />
          <div className="intro_mask" />
          <div className="myname_wrap">
            <h1 className="myname">
              {profile.showJob && <span className="hero_job">{profile.job}</span>}
              SHIN WOO JAE
            </h1>
          </div>
        </div>
      </main>
      <section className="about" ref={aboutRef}>
        <div className="about_left">
          <h3>About me</h3>
          <div className="about_profile" />
          <h4 className="about_name">신우재{profile.showJob && <span> {profile.job}</span>}</h4>
          <dl className="about_careers" aria-label="근무 이력">
            {employmentHistory.map(({ company, department, period }) => (
              <div key={company}>
                <dt>
                  {company}
                  {department && <span className="career_department">{department}</span>}
                </dt>
                <dd>{period}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="about_right">
          <div className="qna_ani" ref={qnaAniRef}>
            <h3>Interview</h3>
            <div className="qnaList">
              {qnaList.map((qna) => (
                <div key={qna.id} className="qna">
                  <span className="qna_question">{qna.question}</span>
                  <p className="qna_answer">{qna.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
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
              <ProjectCarousel
                isMobile={isMobile}
                projects={projects}
                slider={projectSlider}
                onOpen={setActiveProject}
                onPreload={preload}
              />
            </div>
          </div>
          <div className="exp_cont" ref={expRef}>
            <div className="exp_ani" ref={expAniRef}>
              <ExperienceCarousel experiences={experiences} isMobile={isMobile} slider={expSlider} />
            </div>
          </div>
        </div>
      </section>
      <ContactSection contactRef={contactRef} email={email} copyStatus={copyStatus} onCopy={() => copy(email)} />
      <div className="floating">
        <div className="resume">
          <Button id="goResume" to={profile.resume} target="_blank" aria-label="이력서 열기">
            <img width="20" height="20" src={require('../assets/images/icon_resume.png')} alt="" />
          </Button>
        </div>
        <div className="copyMail">
          <Button id="copyMail" onClick={() => copy(email)} aria-label="메일 주소 복사" aria-describedby="copy-feedback">
            <img width="20" height="20" src={require('../assets/images/icon_mail.png')} alt="" />
          </Button>
        </div>
        <div className="goTop">
          <Button id="goTop" onClick={() => scrollToSection('main')} aria-label="맨 위로 이동">
            <img width="20" height="20" src={require('../assets/images/icon_goTop.png')} alt="" />
          </Button>
        </div>
      </div>
      <Modal isOpen={!!activeProject} onClose={closeProject} project={activeProject}>
        <ErrorBoundary>
          <Suspense fallback={<div className="modal-loading" />}>
            {activeProject && <ProjectDetail project={activeProject} />}
          </Suspense>
        </ErrorBoundary>
      </Modal>
    </div>
  );
}
