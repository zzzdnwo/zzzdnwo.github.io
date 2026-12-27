import { employmentHistory } from '../data/experiences';
import useRevealOnScroll from '../hooks/useRevealOnScroll';

export default function AboutSection({ aboutRef, job, qnaList }) {
  const qnaAniRef = useRevealOnScroll({ threshold: 0.12 });

  return (
    <section className="about" ref={aboutRef}>
      <div className="about_left">
        <h3>About me</h3>
        <div className="about_profile" />
        <h4 className="about_name">신우재{job && <span> {job}</span>}</h4>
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
  );
}
