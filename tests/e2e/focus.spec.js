const { test, expect } = require('@playwright/test');
const { frontend } = require('../../src/data/routes.json');

const onDark = 'rgb(221, 236, 255)';
const onLight = 'rgb(39, 90, 193)';

async function expectRing(locator, color) {
  await locator.focus();
  await expect(locator).toHaveCSS('outline-style', 'solid');
  await expect(locator).toHaveCSS('outline-width', '2px');
  await expect(locator).toHaveCSS('outline-color', color);
}

test('키보드 포커스 테두리는 배경에 맞는 색으로 보인다', async ({ page }) => {
  await page.goto(frontend.portfolio);
  const card = page.getByRole('button', { name: /^뉴젠보드 .*자세히 보기$/ });
  await expectRing(card, onDark);
  await expectRing(page.locator('.floating a').first(), onLight);

  await card.press('Enter');
  const detail = page.getByRole('dialog', { name: '뉴젠보드', exact: true });
  await expectRing(detail.locator('.screen_item').first(), onLight);
  await page.keyboard.press('Enter');
  await expectRing(page.locator('.image_modal .btn_next'), onDark);

  await page.goto(frontend.resume);
  await expectRing(page.locator('.preview_toggle').first(), onLight);
});

test('마우스로 누른 버튼에는 테두리가 나타나지 않는다', async ({ page }) => {
  await page.goto(frontend.portfolio);
  const mail = page.locator('.contact .mail');
  await mail.click();
  await expect(mail).toBeFocused();
  await expect(mail).toHaveCSS('outline-style', 'none');
});

test('이력서 메뉴로 이동한 섹션에는 테두리가 나타나지 않고 키보드 탐색은 그 위치에서 이어진다', async ({ page }) => {
  await page.goto(frontend.resume);
  const links = page.locator('.resume_nav a');
  await links.first().waitFor();
  for (let index = 0; index < await links.count(); index++) {
    await links.nth(index).press('Enter');
    const target = page.locator(await links.nth(index).getAttribute('href'));
    await expect(target).toBeFocused();
    await expect(target).toHaveCSS('outline-style', 'none');
  }
  await links.nth(3).press('Enter');
  await expect(page.locator('#projects')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('.preview_toggle').first()).toBeFocused();
});

test('모바일 카드의 테두리가 가로 스크롤 영역에서 잘리지 않는다', async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 852 });
  await page.goto(frontend.portfolio);
  const card = page.locator('.project_trigger').first();
  await expectRing(card, onDark);
  const ring = await card.evaluate(el => {
    const { outlineWidth, outlineOffset } = getComputedStyle(el);
    return parseFloat(outlineWidth) + parseFloat(outlineOffset);
  });
  const cardBox = await card.boundingBox();
  const listBox = await page.locator('.project_cont .slider').boundingBox();
  expect(cardBox.y - ring).toBeGreaterThanOrEqual(listBox.y);
  expect(cardBox.y + cardBox.height + ring).toBeLessThanOrEqual(listBox.y + listBox.height);
  expect(cardBox.x - ring).toBeGreaterThanOrEqual(listBox.x);
});
