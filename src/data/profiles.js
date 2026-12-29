import routes from './routes.json';
import projects from './projects';
import experiences, { employmentHistory, resumeSkills } from './experiences';
import stacks from './stacks';
import qnaList, { publisherQuestions } from './qna';
import publishingWork from './publishingWork';
import certifications from './certifications';
import prioritize from './prioritize';

const person = { name: '신우재', employmentHistory, certifications };

const frontend = {
  ...person,
  ...routes.frontend,
  projects,
  experiences,
  stacks,
  resumeSkills,
  qnaList,
  introduction: {
    headline: '"UI 구현과 구조 개선을 통해 서비스 품질과 개발 효율을 높이는 프론트엔드 개발자"',
    paragraphs: [
      'React와 TypeScript 기반 프로젝트에서 다양한 화면을 구현하며 공통 컴포넌트화와 코드 정리를 통해 반복 작업을 줄이고 운영 중 발생하는 이슈에도 빠르게 대응해왔습니다.',
      '동료들과 구현 과정에서 발생하는 이슈를 공유하고, 코드 리뷰와 의견 교환을 통해 더 나은 결과를 만들며 팀의 개발 효율과 서비스 완성도에 기여하고 싶습니다.',
    ],
  },
};

const publisherOrder = ['styling', 'interaction', 'quality', 'frontend', 'collaboration'];
const publisherStacks = prioritize(stacks, publisherOrder).map(stack => {
  if (stack.id === 'styling') return { ...stack, item: [...stack.item, '반응형 레이아웃'] };
  if (stack.id === 'quality') return { ...stack, item: ['웹 접근성', 'SEO', ...stack.item] };
  return stack;
});

const projectOrder = publishingWork.map(work => work.id);
const workById = new Map(publishingWork.map(work => [work.id, work]));
const publisher = {
  ...person,
  ...routes.publisher,
  projects: prioritize(projects, projectOrder).map(project => {
    const { experience, ...card } = workById.get(project.id) ?? {};
    return { ...project, ...card };
  }),
  experiences: prioritize(experiences, projectOrder).map(original => {
    const experience = workById.get(original.id)?.experience;
    return experience ? { ...original, ...experience, resumeAchievement: experience.achievement } : original;
  }),
  introduction: {
    headline: '반응형 화면 구현부터 데이터 연동까지 경험한 웹퍼블리셔',
    paragraphs: [
      '시안을 받으면 사용자가 어떤 순서로 정보를 읽고 화면을 조작할지 먼저 살펴봅니다. 그 흐름에 맞춰 시맨틱 태그로 문서 구조를 잡고 작은 화면에서도 중요한 정보가 잘 보이는지 키보드만으로도 필요한 기능을 쓸 수 있는지 확인합니다.',
      'React와 TypeScript를 활용해 상태 관리와 API 연동까지 맡아 왔습니다. 디자이너 및 개발자와 동작 방식을 조율하고 탭이나 드롭다운처럼 자주 쓰는 요소를 공통 컴포넌트로 만들어 반복 작업을 줄였습니다.',
    ],
  },
  qnaList: publisherQuestions,
  stacks: publisherStacks,
  resumeSkills: [...new Set([
    'HTML5', 'CSS3', 'SCSS', 'JavaScript', '반응형 웹', '웹 접근성', 'Lighthouse', 'Figma', 'Zeplin', 'Git',
    ...resumeSkills,
  ])],
};

const profiles = { frontend, publisher };
export default profiles;
