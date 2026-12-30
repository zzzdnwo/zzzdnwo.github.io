const { test, expect } = require('@playwright/test');
const { frontend } = require('../../src/data/routes.json');

test.use({ viewport: { width: 393, height: 852 }, isMobile: true, hasTouch: true });

const getTip = page => page.locator('.floating .copyMail')
  .evaluate(element => getComputedStyle(element, '::before').content);

test('메일 복사 버튼을 누른 뒤 말풍선이 남지 않는다', async ({ page }) => {
  await page.goto(frontend.portfolio);
  await page.locator('#copyMail').tap();
  await expect(page.locator('#copy-feedback')).not.toBeEmpty();
  expect(await getTip(page)).toBe('none');
  await expect(page.locator('#copyMail')).toHaveCSS('opacity', '1');
});

test('작업 메뉴를 누르고 다른 영역으로 스크롤하면 현재 메뉴만 강조한다', async ({ page }) => {
  await page.goto(frontend.portfolio);
  const project = page.getByRole('button', { name: 'Project', exact: true });
  const experience = page.getByRole('button', { name: 'Experience', exact: true });
  await project.tap();
  await expect(project).toHaveCSS('color', 'rgb(255, 255, 255)');
  await page.locator('.exp_cont').evaluate(element => element.scrollIntoView());
  await expect(experience).toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(project).toHaveCSS('color', 'rgb(153, 153, 153)');
});

test.describe('마우스', () => {
  test.use({ viewport: { width: 1366, height: 900 }, isMobile: false, hasTouch: false });

  test('메일 복사 버튼에 마우스를 올리면 말풍선을 보여 준다', async ({ page }) => {
    await page.goto(frontend.portfolio);
    await page.locator('#copyMail').hover();
    expect(await getTip(page)).toBe('"메일복사"');
  });
});
