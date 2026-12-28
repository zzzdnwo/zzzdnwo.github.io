// 홈과 이력서의 dl 안에서 한 회사의 소속과 근무 기간을 표시한다.
export default function CareerSummary({ career: { company, department, period } }) {
  return (
    <>
      <dt>
        {company}
        {department && <span className="career_department">{department}</span>}
      </dt>
      <dd>{period}</dd>
    </>
  );
}
