import { employmentHistory } from '../data/experiences';
import CareerSummary from './CareerSummary';
import useRevealOnScroll from '../hooks/useRevealOnScroll';

export default function AboutSection({ aboutRef, job, qnaList }) {
  const qnaAniRef = useRevealOnScroll({ threshold: 0.12 });

  return (
    <section className="about" ref={aboutRef}>
      <div className="about_left">
        <h2>About me</h2>
        <div className="about_profile" />
        <h3 className="about_name">신우재{job && <span> {job}</span>}</h3>
        <dl className="about_careers" aria-label="근무 이력">
          {employmentHistory.map(career => (
            <div key={career.company}>
              <CareerSummary career={career} />
            </div>
          ))}
        </dl>
      </div>
      <div className="about_right">
        <div className="qna_ani" ref={qnaAniRef}>
          <h2>Interview</h2>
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
