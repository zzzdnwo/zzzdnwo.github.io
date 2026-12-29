const { test, expect } = require('@playwright/test');
const { publisher } = require('../../src/data/routes.json');

test.use({ viewport: { width: 393, height: 852 }, isMobile: true, hasTouch: true });

for (const [label, menu, list] of [['프로젝트', 'Project', '.project_cont'], ['경력', 'Experience', '.exp_cont']]) {
  test(`${label} 화살표로 양 끝까지 이동하고 화면 회전 후에도 현재 카드를 표시한다`, async ({ page }) => {
    await page.goto(publisher.portfolio);
    await page.getByRole('button', { name: menu, exact: true }).tap();
    const cards = page.locator(`${list} .slider > li`);
    const total = await cards.count();
    const position = page.locator(`${list} [role="status"]`);
    const next = page.getByRole('button', { name: `다음 ${label}` });
    const previous = page.getByRole('button', { name: `이전 ${label}` });
    const expectCard = async number => {
      await expect(position).toHaveText(`${label} ${total}개 중 ${number}번째`);
      await expect.poll(async () => {
        const { x, width } = await cards.nth(number - 1).boundingBox();
        return x >= 0 && x + width <= page.viewportSize().width;
      }).toBe(true);
    };
    await expect(previous).toHaveCount(0);
    await expectCard(1);
    const nextBox = await next.boundingBox();
    expect(Math.min(nextBox.width, nextBox.height)).toBeGreaterThanOrEqual(32);

    for (let number = 2; number < total; number++) {
      await next.tap();
      await expectCard(number);
    }
    // 화살표가 사라지는 양 끝에서는 남은 화살표로 포커스를 옮긴다.
    await next.press('Enter');
    await expect(next).toHaveCount(0);
    await expect(previous).toBeFocused();
    await expectCard(total);
    if (label === '프로젝트') {
      const box = await page.locator('.project_trigger').last().boundingBox();
      const x = nextBox.x + nextBox.width * 0.75;
      expect(x).toBeGreaterThan(box.x + box.width);
      await page.touchscreen.tap(x, box.y + box.height / 2);
      await expect(page.getByRole('dialog')).toHaveCount(0);
    }

    for (let number = total - 1; number > 1; number--) {
      await previous.tap();
      await expectCard(number);
    }
    await previous.press('Enter');
    await expect(previous).toHaveCount(0);
    await expect(next).toBeFocused();

    await next.tap();
    await expectCard(2);
    await page.setViewportSize({ width: 852, height: 393 });
    await expect(position).toHaveCount(0);
    await expect(next).toHaveCount(0);
    await page.setViewportSize({ width: 393, height: 852 });
    await expect(position).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(393);
  });
}
