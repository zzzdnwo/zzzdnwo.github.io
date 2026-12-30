const { test, expect } = require('@playwright/test');
const routes = require('../../src/data/routes.json');
const messages = require('./messages');

test('이력서에서 포트폴리오로 새로고침 없이 이동하고, 뒤로 가면 보던 위치로 돌아온다', async ({ page }) => {
  for (const { resume, portfolio } of [routes.frontend, routes.publisher]) {
    await page.goto(resume);
    const link = page.locator(`.url_Item a[href="${portfolio}"]`);
    await link.scrollIntoViewIfNeeded();
    const position = await page.evaluate(() => { window.samePage = true; return window.scrollY; });
    expect(position).toBeGreaterThan(1000);

    await link.click();
    await expect(page.locator('.about_name')).toBeAttached();
    await expect(page).toHaveURL(portfolio);
    expect(await page.evaluate(() => [window.samePage, window.scrollY])).toEqual([true, 0]);
    await expect(page.locator('.myname')).toBeInViewport();

    await page.goBack();
    await expect(link).toBeInViewport();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeCloseTo(position, -1);
  }
});

test('모바일 고정 메뉴는 화면 전체 너비로 상단에 붙고 위쪽 상태바 영역까지 가린다', async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 852 });
  await page.goto(routes.frontend.resume);
  const nav = page.locator('.resume_nav');
  const mail = page.locator('.profile_mail');
  await nav.waitFor();
  // 고정되기 전에는 메뉴 위쪽 가림막이 머리글을 덮지 않는다.
  expect(await mail.evaluate(element => {
    const { x, y, width, height } = element.getBoundingClientRect();
    return document.elementFromPoint(x + width / 2, y + height / 2) === element;
  })).toBe(true);
  for (const colorScheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme });
    await page.evaluate(() => window.scrollTo(0, 1200));
    await expect.poll(async () => (await nav.boundingBox()).y).toBe(0);
    expect(await nav.boundingBox()).toMatchObject({ x: 0, width: 393 });
    const readColors = () => nav.evaluate(element => {
      const cover = getComputedStyle(element, '::after');
      return {
        nav: getComputedStyle(element).backgroundColor,
        cover: cover.backgroundColor,
        coverHeight: parseFloat(cover.height),
        page: getComputedStyle(document.body).backgroundColor,
      };
    });
    const surface = colorScheme === 'dark' ? 'rgb(23, 27, 33)' : 'rgb(255, 255, 255)';
    await expect.poll(readColors).toMatchObject({ nav: surface, cover: surface, page: surface });
    // 상태바 영역은 기기에 따라 약 44~62px이다.
    expect((await readColors()).coverHeight).toBeGreaterThanOrEqual(62);
  }
});

for (const { resume, job, locale, portfolio } of Object.values(routes)) {
  const labels = messages[locale].resume;

  test(`${job} 이력서 직접 접속과 갤러리 및 인쇄 레이아웃`, async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 852 });
    await page.goto(resume);
    await expect(page.getByText(job, { exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: labels.portfolio })).toHaveAttribute('href', portfolio);
    const nav = page.getByRole('navigation', { name: labels.contents });
    const projects = nav.getByRole('link', { name: labels.nav.projects });
    await projects.click();
    await expect(projects).toHaveAttribute('aria-current', 'location');
    const toggle = page.locator('.project_item').nth(3).getByRole('button', { name: labels.showScreens });
    await toggle.click();
    const preview = page.locator('.screen_item').first();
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
