import profiles from './profiles';
import projectDetails from './projectDetails';

test.each(Object.values(profiles))('$job 프로젝트와 경력이 올바른 상세 데이터에 연결된다', profile => {
  const projectIds = profile.projects.map(project => project.id);
  const experienceIds = profile.experiences.map(experience => experience.id);
  expect(new Set(projectIds).size).toBe(projectIds.length);
  expect(new Set(experienceIds).size).toBe(experienceIds.length);
  expect(projectIds).toEqual(expect.arrayContaining(experienceIds));

  for (const project of profile.projects) {
    const detail = projectDetails[project.id];
    expect(detail).toBeDefined();
    const featureIds = detail.sections.flatMap(section => section.items.map(item => item.id));
    expect(featureIds).toEqual(expect.arrayContaining(project.focus ?? []));
  }
});

test('모든 갤러리에서 WebP 미리보기와 확대용 원본을 분리하고 항목별 이름을 구분한다', () => {
  for (const detail of Object.values(projectDetails)) {
    const screens = detail.screens ?? [];
    expect(new Set(screens.map(item => item.label)).size).toBe(screens.length);
    for (const item of screens) {
      expect(item.thumbnail).toMatch(/\.webp$/i);
      expect(item.src).toBeTruthy();
      expect(item.src).not.toBe(item.thumbnail);
      expect(/\.mp4$/i.test(item.src)).toBe(Boolean(item.isVideo));
    }
  }
});
