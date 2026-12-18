import routes from './routes.json';
import projects from './projects';
import experiences, { resumeSkills } from './experiences';
import stacks from './stacks';
import qnaList, { publisherQuestions } from './qna';
import publishingWork from './publishingWork';
import prioritize from './prioritize';

const frontend = {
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
const publisher = {
  ...routes.publisher,
  showJob: true,
  projects: prioritize(projects, projectOrder).map(project => {
    const { experience, ...card } = publishingWork.find(work => work.id === project.id) || {};
    return { ...project, ...card };
  }),
  experiences: prioritize(experiences, projectOrder).map(original => {
    const experience = publishingWork.find(work => work.id === original.id)?.experience;
    return experience ? { ...original, ...experience, resumeAchievement: experience.achievement } : original;
  }),
  introduction: {
    headline: '시안을 화면으로 옮기고, 실제 데이터가 들어온 뒤의 레이아웃까지 다듬습니다.',
    paragraphs: [
      '대표 홈페이지와 제품별 마이크로사이트를 제작하고 운영했습니다. 섹션이 화면에 들어오는 시점에 맞춰 애니메이션과 숫자 카운트업을 조정하고, Lighthouse로 접근성과 검색 노출에 영향을 주는 마크업을 점검했습니다.',
      '리포트 편집 화면에서는 반복되는 패널과 입력 요소의 스타일을 통일했습니다. 긴 데이터가 들어오는 업무용 표와 모바일 재무 차트는 화면 폭과 내용에 맞게 배치를 조정했습니다.',
      '뉴젠보드에서는 React와 TypeScript로 공통 UI를 만들고, 메뉴의 선택 상태 관리와 매뉴얼 등록·수정·삭제 API 연동까지 담당했습니다.',
    ],
  },
  qnaList: publisherQuestions,
  stacks: publisherStacks,
  resumeSkills: [...new Set([
    'HTML5', 'CSS3', 'SCSS', 'JavaScript', '반응형 웹', '웹 접근성', 'Lighthouse', 'Figma', 'Zeplin', 'Git',
    ...resumeSkills,
  ])],
};

const profiles = [frontend, publisher];
export default profiles;
