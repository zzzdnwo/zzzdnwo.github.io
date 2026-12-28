const { test, expect } = require('@playwright/test');
const { frontend, publisher } = require('../../src/data/routes.json');

for (const profile of [frontend, publisher]) {
  test(`${profile.job} PC에서 제목이 첫 프레임부터 잘리지 않고 보인다`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    // 브라우저 속도에 따라 검사 시점이 달라지지 않도록 제목 모션만 시작점에서 멈춘다.
    await page.addInitScript(() => {
      const observer = new MutationObserver(() => {
        const title = document.querySelector('.myname');
        if (!title) return;
        title.style.animationPlayState = 'paused';
        observer.disconnect();
      });
      observer.observe(document, { childList: true, subtree: true });
    });
    await page.goto(profile.portfolio);
    const heading = page.getByRole('heading', { level: 1 });
    await expect(heading).toHaveCSS('animation-delay', '0s');
    await expect(heading).toBeInViewport({ ratio: 1 });
    expect(await heading.evaluate(el => Number(getComputedStyle(el).opacity))).toBeGreaterThanOrEqual(0.5);
    await heading.evaluate(el => el.style.removeProperty('animation-play-state'));
    await expect(heading).toHaveCSS('opacity', '1');
  });

  test(`${profile.job} 모바일에서 앱이 도착하기 전에 제목을 표시하고 같은 요소에 React를 연결한다`, async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 852 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => {
      if (message.type() === 'error' && /React|hydration/i.test(message.text())) errors.push(message.text());
    });
    let release;
    const pending = new Promise(resolve => { release = resolve; });
    await page.route('**/static/js/main.*.js', async route => {
      await pending;
      await route.continue();
    });
    const heading = page.getByRole('heading', { level: 1 });
    let initialTitle;
    try {
      await page.goto(profile.portfolio, { waitUntil: 'commit' });
      await expect(heading).toHaveText(profile.showJob ? `${profile.job}SHIN WOO JAE` : 'SHIN WOO JAE');
      initialTitle = await heading.elementHandle();
      await expect(heading).toBeInViewport();
      await expect(heading).toHaveCSS('opacity', '1');
      await expect(page.locator('.work_nav')).toHaveCount(0);
      await expect(page.locator('.three_background')).toHaveCount(0);
      await expect.poll(() => page.evaluate(() =>
        Array.from(document.fonts).some(font =>
          font.family.includes('Poppins') && font.weight === '700' && font.status === 'loaded'
        )
      )).toBe(true);
    } finally {
      release();
    }
    await expect(page.locator('.work_nav')).toBeAttached();
    expect(await heading.evaluate((el, initial) => el === initial, initialTitle)).toBe(true);
    expect(errors).toEqual([]);
  });
}

test('모션이 켜져 있어도 WebGL 2 초기화에 실패하면 배경과 탐색 메뉴가 유지된다', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type === 'webgl2') {
        window.webglAttempted = true;
        return null;
      }
      return getContext.call(this, type, ...args);
    };
  });
  await page.goto(frontend.portfolio);
  await page.waitForFunction(() => window.webglAttempted);
  await expect(page.locator('.three_background')).toHaveCount(0);
  await expect(page.locator('.main_bg')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.locator('.gnb').getByRole('button', { name: 'Project', exact: true }).click();
  await expect(page.locator('.project_cont')).toBeInViewport();
});
