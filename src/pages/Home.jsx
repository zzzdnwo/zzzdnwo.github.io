import { Suspense, useCallback, useEffect, useState } from 'react';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-900.css';
import '../assets/scss/main.scss';
import resumeIcon from '../assets/images/icon_resume.png';
import mailIcon from '../assets/images/icon_mail.png';
import topIcon from '../assets/images/icon_goTop.png';
import AboutSection from '../components/AboutSection';
import Button from '../components/Button';
import ContactSection from '../components/ContactSection';
import ErrorBoundary from '../components/ErrorBoundary';
import HeaderNavigation from '../components/HeaderNavigation';
import Modal from '../components/Modal';
import WorkSection from '../components/WorkSection';
import { email } from '../data/contact';
import useClipboard from '../hooks/useClipboard';
import useNearViewport from '../hooks/useNearViewport';
import usePageNavigation from '../hooks/usePageNavigation';
import useProfile from '../hooks/useProfile';
import { useLocale } from '../locales/LocaleContext';
import withLocale from '../locales/withLocale';

function Home({ profileId, job, isMobile }) {
  const profile = useProfile(profileId, 'portfolio');
  const { messages, ProjectDetail } = useLocale();
  const { shortcuts } = messages;
  const [activeProject, setActiveProject] = useState(null);
  const closeProject = useCallback(() => setActiveProject(null), []);
  const { copy, status: copyStatus } = useClipboard();
  const copyEmail = () => copy(email);

  const { refs, activeSection, gnbTheme, showGnb, scrollToSection } = usePageNavigation();

  // 터치 기기에서는 카드를 가리키는 동작이 없으므로 목록이 가까워질 때 상세를 준비한다.
  const nearProjects = useNearViewport(refs.project);
  useEffect(() => {
    if (nearProjects) ProjectDetail.preload();
  }, [nearProjects, ProjectDetail]);

  return (
    <>
      <HeaderNavigation
        profile={profile}
        activeSection={activeSection}
        gnbTheme={gnbTheme}
        showGnb={showGnb}
        onNavigate={scrollToSection}
      />
      <AboutSection aboutRef={refs.about} job={job} profile={profile} />
      <WorkSection
        profile={profile}
        isMobile={isMobile}
        refs={refs}
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpen={setActiveProject}
        onPreload={ProjectDetail.preload}
      />
      <ContactSection contactRef={refs.contact} copyStatus={copyStatus} onCopy={copyEmail} />
      <div className="floating">
        <div className="resume" data-tip={shortcuts.resumeTip}>
          <Button id="goResume" to={profile.resume} target="_blank" aria-label={shortcuts.resume}>
            <img width="20" height="20" src={resumeIcon} alt="" />
          </Button>
        </div>
        <div className="copyMail" data-tip={shortcuts.mailTip}>
          <Button id="copyMail" onClick={copyEmail} aria-label={shortcuts.mail} aria-describedby="copy-feedback">
            <img width="20" height="20" src={mailIcon} alt="" />
          </Button>
        </div>
        <div className="goTop">
          <Button id="goTop" onClick={() => scrollToSection('main')} aria-label={shortcuts.top}>
            <img width="20" height="20" src={topIcon} alt="" />
          </Button>
        </div>
      </div>
      <Modal isOpen={!!activeProject} onClose={closeProject} project={activeProject}>
        <ErrorBoundary fallback={<div role="alert">{messages.error}</div>}>
          <Suspense fallback={<div className="modal-loading" />}>
            {activeProject && <ProjectDetail projectId={activeProject.id} project={activeProject} />}
          </Suspense>
        </ErrorBoundary>
      </Modal>
    </>
  );
}

export default withLocale(Home);
