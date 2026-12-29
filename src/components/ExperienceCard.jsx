import { useLocale } from '../locales/LocaleContext';

export default function ExperienceCard({ experience }) {
  const labels = useLocale().messages.experience;

  return (
    <li>
      <table>
        <tbody>
          <tr><th>{labels.title}</th><td>{experience.title}</td></tr>
          <tr><th>{labels.period}</th><td>{experience.period}</td></tr>
          <tr><th>{labels.achievement}</th><td>{experience.achievement}</td></tr>
          <tr>
            <th>{labels.roles}</th>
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
            <th>{labels.skills}</th>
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
