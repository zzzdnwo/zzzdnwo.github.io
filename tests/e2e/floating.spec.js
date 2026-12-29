const { test, expect } = require('@playwright/test');
const routes = require('../../src/data/routes.json');
const messages = require('./messages');

// 카드나 문단의 상자가 아니라 실제 글자가 끝나는 위치를 잰다.
function getTextRight(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let right = 0;
  while (walker.nextNode()) {
    const range = document.createRange();
    range.selectNodeContents(walker.currentNode);
    for (const rect of range.getClientRects()) right = Math.max(right, rect.right);
  }
  return right;
}

for (const { job, locale, portfolio } of Object.values(routes)) {
  const { carousel } = messages[locale];
  test(`${job} 떠 있는 버튼이 인터뷰와 경력의 글자를 가리지 않는다`, async ({ page }) => {
    await page.goto(portfolio);
    await page.locator('.exp_list').waitFor();
    await page.evaluate(() => document.fonts.ready);
    for (const width of [1920, 1600, 1441, 1440, 1366, 1024, 897, 896, 769, 768, 393, 360, 320]) {
      await page.setViewportSize({ width, height: 800 });
      // 모바일에서는 가로 목록의 다음 카드가 화면 밖에 있으므로 첫 카드만 확인한다.
      await expect(page.getByRole('button', { name: carousel.next(carousel.experiences) })).toHaveCount(width <= 768 ? 1 : 0);
      const cards = page.locator(width <= 768 ? '.exp_list > li:first-child' : '.exp_list');
      const { x } = await page.locator('.floating').boundingBox();
      expect(await page.locator('.qnaList').evaluate(getTextRight), `인터뷰 ${width}px`).toBeLessThanOrEqual(x);
      expect(await cards.evaluate(getTextRight), `경력 ${width}px`).toBeLessThanOrEqual(x);
    }
  });
}
