import ResumeProjectList from '../components/ResumeProjectList';
import { employmentHistory } from '../data/experiences';
import '../assets/scss/pages/resume.scss';

const certifications = [
  { name: '컴퓨터그래픽스운용기능사', agency: '한국산업인력관리공단', date: '2020.10' },
  { name: '웹디자인기능사', agency: '한국산업인력관리공단', date: '2020.09' },
  { name: 'GTQ 1급', agency: '한국생산성본부', date: '2020.08' },
];

export default function Resume({ profile }) {
  const { job, introduction, resumeSkills, experiences } = profile;
  return (
    <div className="resumeCont">
      <main>
        <div className="resume_header">
          <div className="resume_profile">
            <span className="profile_job">{job}</span>
            <span className="profile_name">신우재</span>
            <span className="profile_mail">seosson@naver.com</span>
          </div>
        </div>
        <div className="resume_content">
          <section className="introduce">
            <div className="section_title">자기소개</div>
            <div className="section_content">
              <h3>{introduction.headline}</h3>
              {introduction.paragraphs.map(text => <p key={text}>{text}</p>)}
            </div>
          </section>
          <section className="skill">
            <div className="section_title">기술스택</div>
            <div className="section_content">
              <ul className="skill_list">
                {resumeSkills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          </section>
          <section className="career" aria-labelledby="career-title">
            <h2 className="section_title" id="career-title">경력</h2>
            <dl className="section_content">
              {employmentHistory.map(({ company, department, period }) => (
                <div className="career_item" key={company}>
                  <dt>
                    {company}
                    {department && <span className="career_department">{department}</span>}
                  </dt>
                  <dd>{period}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="project">
            <div className="section_title">프로젝트</div>
            <div className="section_content"><ResumeProjectList experiences={experiences} /></div>
          </section>
          <section className="cert">
            <div className="section_title">자격증</div>
            <div className="section_content">
              <ul className="cert_list">
                {certifications.map((certification) => (
                  <li key={certification.name}>
                    <p className="cert_name">{certification.name}</p>
                    <p className="cert_agency">{certification.agency}</p>
                    <p className="cert_date">{certification.date}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <section className="url">
            <div className="section_title">포트폴리오</div>
            <div className="section_content">
              <h3>URL</h3>
              <div className="urlBox">
                <span className="url_Item"><a href="https://github.com/zzzdnwo">Github</a></span>
                <span className="url_Item"><a href={profile.portfolio}>{profile.showJob && `${job} `}포트폴리오</a></span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
