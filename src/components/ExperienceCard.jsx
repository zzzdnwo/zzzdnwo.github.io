import React from 'react';

function Achievement({ children }) {
  const lines = children.split('\n');

  return lines.map((line, index) => (
    <React.Fragment key={`${line}-${index}`}>
      {line}
      {index < lines.length - 1 && <br />}
    </React.Fragment>
  ));
}

export default function ExperienceCard({ experience }) {
  return (
    <li>
      <table>
        <tbody>
          <tr><th>업무명</th><td>{experience.title}</td></tr>
          <tr><th>기간</th><td>{experience.period}</td></tr>
          <tr><th>성과</th><td><Achievement>{experience.achievement}</Achievement></td></tr>
          <tr>
            <th>역할</th>
            <td>
              <ul className="role">
                {experience.roles.map((role) => (
                  <li key={role.title}>
                    {role.title}
                    {role.details?.map((detail) => <div key={detail}>{detail}</div>)}
                  </li>
                ))}
              </ul>
            </td>
          </tr>
          <tr>
            <th>기술</th>
            <td>
              <ul className="skills">
                {experience.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </td>
          </tr>
        </tbody>
      </table>
    </li>
  );
}
