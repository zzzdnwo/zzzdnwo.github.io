import { useLayoutEffect, useRef } from 'react';
import ResumeProjectList from '../components/ResumeProjectList';
import ResumeNav from '../components/ResumeNav';
import { email, githubUrl } from '../data/contact';
import { employmentHistory } from '../data/experiences';
import '../assets/scss/pages/resume.scss';

const certifications = [
  { name: '컴퓨터그래픽스운용기능사', agency: '한국산업인력관리공단', date: '2020.10' },
  { name: '웹디자인기능사', agency: '한국산업인력관리공단', date: '2020.09' },
  { name: 'GTQ 1급', agency: '한국생산성본부', date: '2020.08' },
];

export default function Resume({ profile }) {
  const { job, introduction, resumeSkills, experiences } = profile;
  const resumeRef = useRef(null);

  useLayoutEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('is-revealed');
        observer.unobserve(target);
      }
    });
    // 첫 화면은 그리기 전에 시작하고 이후 항목은 화면에 들어올 때 한 번만 실행합니다.
    const targets = resumeRef.current.querySelectorAll('[data-reveal]');
    for (const target of targets) {
      const { top, bottom } = target.getBoundingClientRect();
      if (top < window.innerHeight && bottom > 0) target.classList.add('is-revealed');
      else observer.observe(target);
    }
    return () => observer.disconnect();
  }, []);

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
              {employmentHistory.map(({ company, department, period, current }, index) => (
                <div className="career_item" key={company} data-current={current} style={{ '--order': index }}>
                  <dt>
                    {company}
                    {department && <span className="career_department">{department}</span>}
                  </dt>
                  <dd>{period}</dd>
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
