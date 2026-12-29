const { test, expect } = require('@playwright/test');
const routes = require('../../src/data/routes.json');
const messages = require('./messages');

test('기본 주소와 404는 앱이나 프로필을 불러오지 않는다', async ({ page }) => {
  const scripts = [];
  page.on('request', req => {
    if (req.resourceType() === 'script') scripts.push(req.url());
  });
  for (const [path, status] of [['/', 200], ['/not-a-page/', 404]]) {
    const response = await page.goto(path);
    expect(response.status()).toBe(status);
    await expect(page.getByRole('heading')).toHaveText('전달받은 링크를 통해 접근할 수 있습니다.');
    await expect(page.locator('script, link[rel="manifest"], a')).toHaveCount(0);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  }
  expect(scripts).toEqual([]);
});

for (const { portfolio, job, locale } of Object.values(routes)) {
  const { navigation, shortcuts } = messages[locale];
  test(`${job} 상단과 작업 메뉴는 같은 항목을 가리키고 제목을 가리지 않는다`, async ({ page }) => {
    await page.goto(portfolio);
    expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
    const titleText = page.getByRole('heading', { level: 1 });
    await expect(titleText).toBeVisible();
    await expect(titleText).toHaveCSS('opacity', '1');
    await expect(titleText).toHaveCSS('animation-name', 'none');
    await page.locator('.work_nav').waitFor();
    await page.evaluate(() => document.fonts.ready);
    const header = page.locator('.gnb');
    const work = page.getByRole('navigation', { name: navigation.work });
    const current = '[aria-current="location"]';
    await header.getByRole('button', { name: 'Contact' }).click();
    await expect(header.locator(current)).toHaveText('Contact');
    await expect(work.locator(current)).toHaveCount(0);
    // 위로 스크롤하면 고정 헤더가 다시 보인다.
    await page.evaluate(() => window.scrollBy(0, -1));
    await header.getByRole('button', { name: 'Tech Stack' }).click();
    await expect(work.locator(current)).toHaveText('Tech Stack');
    const title = await page.locator('.stack_title').first().boundingBox();
    const menu = await header.boundingBox();
    expect(title.y).toBeGreaterThanOrEqual(menu.y + menu.height);
    for (const label of ['Project', 'Experience']) {
      await work.getByRole('button', { name: label }).click();
      await expect(header.locator(current)).toHaveText(label);
      await expect(work.locator(current)).toHaveText(label);
    }
    // 기존 두 메뉴의 기준선(35%와 40%) 사이에서 발생하던 불일치를 검사한다.
    await page.locator('.project_cont').evaluate(el => {
      window.scrollBy(0, el.getBoundingClientRect().top - window.innerHeight * 0.37);
    });
    await expect(header.locator(current)).toHaveText('Tech Stack');
    await expect(work.locator(current)).toHaveText('Tech Stack');
    await page.getByRole('button', { name: shortcuts.top }).click();
    await expect(header.locator(current)).toHaveText('Main');
    await expect(page.locator('.three_background')).toHaveCount(0);
  });
}
