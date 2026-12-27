import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import '../assets/scss/main.scss';
import '../assets/scss/detail.scss';
import AboutSection from '../components/AboutSection';
import Button from '../components/Button';
import ContactSection from '../components/ContactSection';
import ErrorBoundary from '../components/ErrorBoundary';
import HeaderNavigation from '../components/HeaderNavigation';
import HeroSection from '../components/HeroSection';
import Modal from '../components/Modal';
import WorkSection from '../components/WorkSection';
import { email } from '../data/contact';
import useClipboard from '../hooks/useClipboard';
import useMediaQuery from '../hooks/useMediaQuery';
import usePageNavigation from '../hooks/usePageNavigation';

const loadDetail = () => import('../components/ProjectDetail');
const ProjectDetail = lazy(loadDetail);

function preload() {
  loadDetail().catch(() => {});
}

export default function Home({ profile }) {
  const job = profile.showJob ? profile.job : null;
  const [activeProject, setActiveProject] = useState(null);
  const closeProject = useCallback(() => setActiveProject(null), []);
  const { copy, status: copyStatus } = useClipboard();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const copyEmail = () => copy(email);

  const projectRef = useRef(null);
  const stackRef = useRef(null);
  const expRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);
  const { activeSection, gnbTheme, showGnb } = usePageNavigation({
    aboutRef, stackRef, projectRef, expRef, contactRef,
  });

  function scrollToSection(section) {
    if (section === 'main') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const sectionRefs = {
      about: aboutRef,
      stack: stackRef,
      project: projectRef,
      exp: expRef,
      contact: contactRef,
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
      <HeroSection job={job} isMobile={isMobile} />
      <AboutSection aboutRef={aboutRef} job={job} qnaList={profile.qnaList} />
      <WorkSection
        profile={profile}
        isMobile={isMobile}
        stackRef={stackRef}
        projectRef={projectRef}
        expRef={expRef}
        onOpen={setActiveProject}
        onPreload={preload}
      />
      <ContactSection contactRef={contactRef} copyStatus={copyStatus} onCopy={copyEmail} />
      <div className="floating">
        <div className="resume">
          <Button id="goResume" to={profile.resume} target="_blank" aria-label="이력서 열기">
            <img width="20" height="20" src={require('../assets/images/icon_resume.png')} alt="" />
          </Button>
        </div>
        <div className="copyMail">
          <Button id="copyMail" onClick={copyEmail} aria-label="메일 주소 복사" aria-describedby="copy-feedback">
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
