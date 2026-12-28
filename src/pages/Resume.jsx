import CareerSummary from '../components/CareerSummary';
import ResumeProjectList from '../components/ResumeProjectList';
import ResumeNav from '../components/ResumeNav';
import useProfile from '../hooks/useProfile';
import useRevealOnce from '../hooks/useRevealOnce';
import certifications from '../data/certifications';
import { email, githubUrl } from '../data/contact';
import { employmentHistory } from '../data/experiences';
import '../assets/scss/pages/resume.scss';

export default function Resume({ profileId }) {
  const profile = useProfile(profileId, '이력서');
  const { job, introduction, resumeSkills, experiences } = profile;
  const resumeRef = useRevealOnce();

  return (
    <div className="resumeCont" ref={resumeRef}>
      <main>
        <div className="resume_header" id="resume-top" tabIndex={-1}>
          <div className="resume_profile">
            <span className="profile_job">{job}</span>
            <h1 className="profile_name"><span>신우재</span></h1>
            <span className="profile_mail">{email}</span>
          </div>
        </div>
        <ResumeNav />
        <div className="resume_content">
          <section className="introduce" id="intro" tabIndex={-1} data-reveal>
            <h2 className="section_title">자기소개</h2>
            <div className="section_content">
              <h3>{introduction.headline}</h3>
              {introduction.paragraphs.map(text => <p key={text}>{text}</p>)}
            </div>
          </section>
          <section className="skill" id="skills" tabIndex={-1}>
            <h2 className="section_title">기술스택</h2>
            <div className="section_content">
              <ul className="skill_list" data-reveal>
                {resumeSkills.map((skill, index) => <li key={skill} style={{ '--order': index }}>{skill}</li>)}
              </ul>
            </div>
          </section>
          <section className="career" id="career" tabIndex={-1} aria-labelledby="career-title">
            <h2 className="section_title" id="career-title">경력</h2>
            <dl className="section_content" data-reveal>
              {employmentHistory.map((career, index) => (
                <div className="career_item" key={career.company} data-current={career.current} style={{ '--order': index }}>
                  <CareerSummary career={career} />
                </div>
              ))}
            </dl>
          </section>
          <section className="project" id="projects" tabIndex={-1}>
            <h2 className="section_title">프로젝트</h2>
            <div className="section_content"><ResumeProjectList experiences={experiences} /></div>
          </section>
          <section className="cert" id="certifications" tabIndex={-1}>
            <h2 className="section_title">자격증</h2>
            <div className="section_content">
              <ul className="cert_list">
                {certifications.map((certification) => (
                  <li key={certification.name} data-reveal>
                    <p className="cert_name">{certification.name}</p>
                    <p className="cert_agency">{certification.agency}</p>
                    <p className="cert_date">{certification.date}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <section className="url">
            <h2 className="section_title">포트폴리오</h2>
            <div className="section_content">
              <h3>URL</h3>
              <div className="urlBox">
                <span className="url_Item"><a href={githubUrl}>Github</a></span>
                <span className="url_Item"><a href={profile.portfolio}>{profile.showJob && `${job} `}포트폴리오</a></span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
