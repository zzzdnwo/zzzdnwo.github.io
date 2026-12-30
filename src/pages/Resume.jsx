import Button from '../components/Button';
import CareerSummary from '../components/CareerSummary';
import ResumeProjectList from '../components/ResumeProjectList';
import ResumeNav from '../components/ResumeNav';
import LanguageSwitch from '../components/LanguageSwitch';
import ThemeToggle from '../components/ThemeToggle';
import useProfile from '../hooks/useProfile';
import useRevealOnce from '../hooks/useRevealOnce';
import useTheme from '../hooks/useTheme';
import { email, githubUrl } from '../data/contact';
import { useLocale } from '../locales/LocaleContext';
import withLocale from '../locales/withLocale';
import '../assets/scss/pages/resume.scss';

function Resume({ profileId }) {
  const profile = useProfile(profileId, 'resume');
  const { job, introduction, resumeSkills, experiences, employmentHistory, certifications } = profile;
  const messages = useLocale().messages.resume;
  const resumeRef = useRevealOnce();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="resumeCont" ref={resumeRef} data-theme={theme}>
      <main>
        <div className="resume_header" id="resume-top" tabIndex={-1}>
          <div className="resume_tools">
            <LanguageSwitch profile={profile} page="resume" />
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>
          <div className="resume_profile">
            <span className="profile_job">{job}</span>
            <h1 className="profile_name"><span>{profile.name}</span></h1>
            <span className="profile_mail">{email}</span>
          </div>
        </div>
        <ResumeNav />
        <div className="resume_content">
          <section className="introduce" id="intro" tabIndex={-1} data-reveal>
            <h2 className="section_title">{messages.intro}</h2>
            <div className="section_content">
              <h3>{introduction.headline}</h3>
              {introduction.paragraphs.map(text => <p key={text}>{text}</p>)}
            </div>
          </section>
          <section className="skill" id="skills" tabIndex={-1}>
            <h2 className="section_title">{messages.skills}</h2>
            <div className="section_content">
              <ul className="skill_list" data-reveal>
                {resumeSkills.map((skill, index) => <li key={skill} style={{ '--order': index }}>{skill}</li>)}
              </ul>
            </div>
          </section>
          <section className="career" id="career" tabIndex={-1} aria-labelledby="career-title">
            <h2 className="section_title" id="career-title">{messages.career}</h2>
            <dl className="section_content" data-reveal>
              {employmentHistory.map((career, index) => (
                <div className="career_item" key={index} data-current={career.current} style={{ '--order': index }}>
                  <CareerSummary career={career} />
                </div>
              ))}
            </dl>
          </section>
          <section className="project" id="projects" tabIndex={-1}>
            <h2 className="section_title">{messages.projects}</h2>
            <div className="section_content"><ResumeProjectList experiences={experiences} /></div>
          </section>
          <section className="cert" id="certifications" tabIndex={-1}>
            <h2 className="section_title">{messages.certifications}</h2>
            <div className="section_content">
              <ul className="cert_list">
                {certifications.map((certification, index) => (
                  <li key={index} data-reveal>
                    <p className="cert_name">{certification.name}</p>
                    <p className="cert_agency">{certification.agency}</p>
                    <p className="cert_date">{certification.date}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <section className="url">
            <h2 className="section_title">{messages.portfolio}</h2>
            <div className="section_content">
              <h3>URL</h3>
              <div className="urlBox">
                <span className="url_Item"><a href={githubUrl}>Github</a></span>
                <span className="url_Item"><Button to={profile.portfolio}>{profile.showJob && `${job} `}{messages.portfolio}</Button></span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default withLocale(Resume);
