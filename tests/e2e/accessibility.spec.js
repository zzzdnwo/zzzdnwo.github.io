const { test, expect } = require('@playwright/test');
const routes = require('../../src/data/routes.json');
const messages = require('./messages');

for (const { job, locale, portfolio, resume } of Object.values(routes)) {
  const { carousel } = messages[locale];
  for (const [kind, path, colorScheme] of [
    ['포트폴리오', portfolio, 'light'], ['이력서', resume, 'light'], ['다크 모드 이력서', resume, 'dark'],
  ]) {
    test(`${job} ${kind} PC·모바일 접근성과 가로 넘침`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      if (path === portfolio) await page.locator('.work_nav').waitFor();
      else {
        await expect(page.locator('.resumeCont')).toHaveAttribute('data-theme', colorScheme);
        await page.locator('.preview_toggle').first().click();
        await page.locator('.screen_item').first().waitFor();
      }
      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      for (const width of [1366, 393, 320]) {
        await page.setViewportSize({ width, height: 852 });
        if (path === portfolio) {
          await expect(page.getByRole('button', { name: carousel.next(carousel.projects) }))
            .toHaveCount(width <= 768 ? 1 : 0);
        }
        await page.evaluate(() => document.fonts.ready);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
        const violations = await page.evaluate(async () => {
          const result = await window.axe.run({
            runOnly: { type: 'rule', values: [
              'button-name', 'link-name', 'aria-valid-attr-value', 'aria-hidden-focus',
              'color-contrast', 'heading-order', 'label-content-name-mismatch', 'target-size', 'region',
            ] },
          });
          return result.violations.map(v => ({ rule: v.id, elements: v.nodes.map(n => n.target) }));
        });
        expect(violations, `${width}px`).toEqual([]);
      }
    });
  }
}
