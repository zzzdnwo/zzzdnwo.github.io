const { test, expect } = require('@playwright/test');
const routes = require('../../src/data/routes.json');

for (const { resume, job, portfolio } of Object.values(routes)) {
  test(`${job} 이력서 직접 접속과 갤러리 및 인쇄 레이아웃`, async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 852 });
    await page.goto(resume);
    await expect(page.getByText(job, { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: /포트폴리오/ })).toHaveAttribute('href', portfolio);
    const nav = page.getByRole('navigation', { name: '이력서 목차' });
    const projects = nav.getByRole('link', { name: '프로젝트' });
    await projects.click();
    await expect(projects).toHaveAttribute('aria-current', 'location');
    const toggle = page.getByRole('button', { name: /비즈북스.*작업 화면 보기/ });
    await toggle.click();
    const preview = page.getByRole('button', { name: '상담관리 확대 보기' });
    await preview.click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.locator('.image_modal')).toHaveCSS('position', 'fixed');
    await page.keyboard.press('Escape');
    await expect(preview).toBeFocused();
    await page.emulateMedia({ media: 'print' });
    await expect(nav).toBeHidden();
    await expect(preview).toBeHidden();
    const roles = page.locator('.project_role');
    await expect(roles.first()).toBeVisible();
    await expect(page.locator('.project_role:visible')).toHaveCount(await roles.count());
  });
}
