const { test, expect } = require('@playwright/test');
const { publisher } = require('../../src/data/routes.json');

test.use({ viewport: { width: 393, height: 852 }, isMobile: true, hasTouch: true });

for (const [label, menu] of [['프로젝트', 'Project'], ['경력', 'Experience']]) {
  test(`${label} 양 끝에서 포커스를 유지하고 화면 회전 후에도 현재 카드를 표시한다`, async ({ page }) => {
    await page.goto(publisher.portfolio);
    await page.getByRole('button', { name: menu, exact: true }).tap();
    const dots = page.getByRole('group', { name: `${label} 슬라이드 선택` }).getByRole('button');
    const next = page.getByRole('button', { name: `다음 ${label}` });
    const previous = page.getByRole('button', { name: `이전 ${label}` });
    await expect(previous).toHaveCount(0);
    const nextBox = await next.boundingBox();
    const hit = await dots.first().boundingBox();
    expect(Math.min(hit.width, hit.height)).toBeGreaterThanOrEqual(32);
    await dots.nth(-2).tap();
    await expect(dots.nth(-2)).toHaveAttribute('aria-current', 'true');
    await next.press('Enter');
    await expect(next).toHaveCount(0);
    await expect(dots.last()).toBeFocused();
    await expect(dots.last()).toHaveAttribute('aria-current', 'true');
    if (label === '프로젝트') {
      const last = page.locator('.project_trigger').last();
      await expect(last).toBeInViewport({ ratio: 0.99 });
      const box = await last.boundingBox();
      const x = nextBox.x + nextBox.width * 0.75;
      expect(x).toBeGreaterThan(box.x + box.width);
      await page.touchscreen.tap(x, box.y + box.height / 2);
      await expect(page.getByRole('dialog')).toHaveCount(0);
    }
    await dots.nth(1).tap();
    await expect(dots.nth(1)).toHaveAttribute('aria-current', 'true');
    await previous.press('Enter');
    await expect(previous).toHaveCount(0);
    await expect(dots.first()).toBeFocused();
    await page.setViewportSize({ width: 852, height: 393 });
    await expect(dots).toHaveCount(0);
    await page.setViewportSize({ width: 393, height: 852 });
    await expect(dots.first()).toHaveAttribute('aria-current', 'true');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(393);
  });
}
