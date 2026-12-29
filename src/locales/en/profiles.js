import routes from '../../data/routes.json';
import korean from '../../data/profiles';
import experiences, { certifications, employmentHistory } from './experiences';
import { localize } from './localize';
import projects from './projects';
import qnaList from './qna';

const frontendEn = {
  ...korean.frontend,
  ...routes.frontendEn,
  name: 'Shin Woo Jae',
  employmentHistory,
  certifications,
  projects: localize(korean.frontend.projects, projects),
  experiences: localize(korean.frontend.experiences, experiences),
  qnaList,
  introduction: {
    headline: '“A frontend developer who improves service quality and development efficiency through solid UI and better structure”',
    paragraphs: [
      'I have built a wide range of screens in React and TypeScript projects, reducing repetitive work with shared components and cleaner code and responding quickly to issues that come up in production.',
      'I share implementation issues with my teammates and work toward better results through code review and open discussion. I want to contribute to both the team’s efficiency and the quality of the service.',
    ],
  },
};

const profiles = { frontendEn };
export default profiles;
