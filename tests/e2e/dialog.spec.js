const { test, expect } = require('@playwright/test');
const { frontend } = require('../../src/data/routes.json');

const mobile = { viewport: { width: 393, height: 852 }, isMobile: true, hasTouch: true };

async function openDetail(page, name) {
  await page.goto(frontend.portfolio);
  await page.getByRole('button', { name: new RegExp(`^${name} .*자세히 보기$`) }).click();
  const detail = page.getByRole('dialog', { name, exact: true });
  await expect(detail.getByRole('heading', { level: 2 })).toBeVisible();
  // 안내 문구는 제목에 포함하지 않는다.
  await expect(detail.getByRole('heading', { name: '💻 작업 화면', exact: true })).toBeAttached();
  return detail;
}

async function swipe(page, from, to) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [from] });
  for (let i = 1; i <= 5; i++) {
    const at = key => from[key] + (to[key] - from[key]) * i / 5;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: at('x'), y: at('y') }] });
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}

test('열자마자 키보드로 상세 본문을 스크롤한다', async ({ page }) => {
  const detail = await openDetail(page, '뉴젠보드');
  await page.keyboard.press('PageDown');
  await expect.poll(() => detail.locator('.modal_body').evaluate(el => el.scrollTop)).toBeGreaterThan(200);
});

test('확대 화면은 이전 이미지를 남기지 않고 미리보기와 제목을 먼저 보여 준다', async ({ page }) => {
  const detail = await openDetail(page, '제트리포트');
  let release;
  const held = new Promise(resolve => { release = resolve; });
  await page.route(/zReport_screen2\./, async route => { await held; await route.continue(); });
  await detail.getByRole('button', { name: '편집모드 1 확대 보기' }).click();
  const viewer = page.getByRole('dialog', { name: /확대 보기$/ });
  await expect(viewer.locator('.viewer_image.ready')).toBeVisible();
  await expect(viewer.locator('.image_caption')).toHaveText('편집모드 11 / 4');

  await viewer.getByRole('button', { name: '다음 작업 화면' }).click();
  await expect(viewer.locator('.image_caption')).toHaveText('텍스트 편집2 / 4');
  await expect(viewer.getByRole('status')).toHaveText('이미지를 불러오는 중입니다.');
  await expect(viewer.locator('.viewer_image')).toHaveCSS('background-image', /preview-2/);
  await expect(viewer.locator('img')).toHaveCount(1);
  release();
  await expect(viewer.getByRole('status')).toHaveCount(0);
});

test('Escape로 닫은 뒤 뒤로가기는 이전 페이지로 이동한다', async ({ page }) => {
  await page.goto('/');
  const detail = await openDetail(page, '뉴젠보드');
  await detail.getByRole('button', { name: '로그인 확대 보기' }).click();
  await page.keyboard.press('Escape');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => window.history.state?.dialogDepth ?? 0)).toBe(0);
  await page.goBack();
  await expect(page).toHaveURL('/');
});

test.describe('모바일', () => {
  test.use(mobile);

  test('뒤로가기는 확대 화면과 상세를 차례로 닫고 페이지에 머문다', async ({ page }) => {
    const detail = await openDetail(page, '뉴젠보드');
    const preview = detail.getByRole('button', { name: '로그인 확대 보기' });
    await preview.click();
    const viewer = page.getByRole('dialog', { name: '로그인 확대 보기' });
    await expect(viewer).toBeVisible();
    await page.goBack();
    await expect(viewer).toHaveCount(0);
    await expect(detail).toBeVisible();
    await expect(preview).toBeFocused();
    await page.goBack();
    await expect(detail).toHaveCount(0);
    await expect(page).toHaveURL(new RegExp(`${frontend.portfolio}/?$`));
    // 앞으로 가기로 빈 기록에 도착해도 다음 상세와 뒤로가기가 어긋나지 않는다.
    await page.goForward();
    await page.getByRole('button', { name: /^뉴젠보드 .*자세히 보기$/ }).click();
    await expect(detail).toBeVisible();
    await page.goBack();
    await expect(detail).toHaveCount(0);
    await expect(page).toHaveURL(new RegExp(`${frontend.portfolio}/?$`));
  });

  test('이력서의 확대 화면도 뒤로가기로 닫는다', async ({ page }) => {
    await page.goto(frontend.resume);
    await page.getByRole('button', { name: /비즈북스.*작업 화면 보기/ }).click();
    await page.getByRole('button', { name: '상담관리 확대 보기' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.goBack();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page).toHaveURL(new RegExp(`${frontend.resume}/?$`));
  });

  for (const how of ['뒤로가기', 'Escape']) {
    test(`이력서 목차로 이동한 뒤에도 ${how}로 닫으면 읽던 위치에 머문다`, async ({ page }) => {
      await page.goto(frontend.resume);
      await page.getByRole('navigation', { name: '이력서 목차' }).getByRole('link', { name: '프로젝트' }).click();
      await page.getByRole('button', { name: /비즈북스.*작업 화면 보기/ }).click();
      const preview = page.getByRole('button', { name: '상담관리 확대 보기' });
      await preview.click();
      await expect(page.getByRole('dialog')).toBeVisible();
      const position = await page.evaluate(() => window.scrollY);
      if (how === 'Escape') await page.keyboard.press('Escape');
      else await page.goBack();
      await expect(page.getByRole('dialog')).toHaveCount(0);
      await expect(page).toHaveURL(/#projects$/);
      await expect(preview).toBeFocused();
      expect(Math.abs(await page.evaluate(() => window.scrollY) - position)).toBeLessThanOrEqual(1);
    });
  }

  test('밀어서 화면을 넘기고 화살표가 이미지를 가리지 않는다', async ({ page }) => {
    const detail = await openDetail(page, '비욘드 재무보고서');
    await detail.getByRole('button', { name: '재무보고서 PC 확대 보기' }).click();
    const caption = page.locator('.image_caption');
    const content = page.locator('.image_modal_content');
    await expect(page.locator('.viewer_image.ready img')).toHaveCount(3);
    const box = await content.boundingBox();
    const arrow = await page.getByRole('button', { name: '다음 작업 화면' }).boundingBox();
    expect(arrow.y).toBeGreaterThanOrEqual(box.y + box.height);
    expect(arrow.y + arrow.height).toBeLessThanOrEqual(852);

    // 긴 이미지의 세로 스크롤은 화면 넘기기로 처리하지 않고 닫기 버튼도 계속 보인다.
    await swipe(page, { x: 200, y: 600 }, { x: 215, y: 250 });
    await expect.poll(() => content.evaluate(el => el.scrollTop)).toBeGreaterThan(100);
    await expect(caption).toContainText('1 / 3');
    await expect(page.getByRole('button', { name: '확대 화면 닫기' })).toBeInViewport();

    await swipe(page, { x: 320, y: 400 }, { x: 80, y: 410 });
    await expect(caption).toContainText('2 / 3');
    expect(await content.evaluate(el => el.scrollTop)).toBe(0);
    await swipe(page, { x: 80, y: 400 }, { x: 320, y: 410 });
    await expect(caption).toContainText('1 / 3');
  });
});
