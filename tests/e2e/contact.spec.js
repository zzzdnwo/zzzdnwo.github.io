const { test, expect } = require('@playwright/test');
const { frontend } = require('../../src/data/routes.json');

const getImage = icon => icon.evaluate(element => getComputedStyle(element).backgroundImage);

test('메일 복사 아이콘은 마우스를 올리거나 눌러도 크기가 그대로다', async ({ page }) => {
  await page.goto(frontend.portfolio);
  const icon = page.locator('.contact .copyBtn');
  await icon.scrollIntoViewIfNeeded();
  await expect(icon).toHaveCSS('background-size', '20px auto');
  const image = await getImage(icon);
  await page.locator('.contact .mail').hover();
  await expect.poll(() => getImage(icon)).not.toBe(image);
  await expect(icon).toHaveCSS('background-size', '20px auto');
});

test.describe('휴대폰', () => {
  test.use({ viewport: { width: 393, height: 852 }, isMobile: true, hasTouch: true });

  test('메일을 누른 뒤에도 아이콘과 글자색이 원래대로 보인다', async ({ page }) => {
    await page.goto(frontend.portfolio);
    const mail = page.locator('.contact .mail');
    const icon = mail.locator('.copyBtn');
    const image = await getImage(icon);
    await mail.tap();
    await expect(page.locator('#copy-feedback')).not.toBeEmpty();
    await expect(mail).toHaveCSS('color', 'rgb(255, 255, 255)');
    await expect(icon).toHaveCSS('background-size', '20px auto');
    expect(await getImage(icon)).toBe(image);
  });
});
