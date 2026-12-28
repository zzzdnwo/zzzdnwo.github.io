const { test, expect } = require('@playwright/test');
const { frontend } = require('../../src/data/routes.json');

test('작업 화면을 탐색한 뒤 Escape로 상세와 원래 카드까지 돌아온다', async ({ page }) => {
  await page.goto(frontend.portfolio);
  const card = page.getByRole('button', { name: /^뉴젠보드 .*자세히 보기$/ });
  await card.press('Enter');
  const detail = page.getByRole('dialog', { name: '뉴젠보드', exact: true });
  const preview = detail.getByRole('button', { name: '로그인 확대 보기' });
  await preview.click();
  await expect(page.getByRole('button', { name: '확대 화면 닫기' })).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  const video = page.getByLabel('PDF 다운로드 시연 영상');
  await expect(video).toBeVisible();
  await expect(video).toHaveJSProperty('autoplay', false);
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('img', { name: '로그인 확대 이미지' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(preview).toBeFocused();
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
  await page.keyboard.press('Escape');
  await expect(card).toBeFocused();
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
});
