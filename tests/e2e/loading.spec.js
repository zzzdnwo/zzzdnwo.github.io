const { test, expect } = require('@playwright/test');
const routes = require('../../src/data/routes.json');

const { frontend } = routes;

for (const { name, colorScheme, saved, background } of [
  { name: '기기가 라이트 모드', colorScheme: 'light', background: 'rgb(255, 255, 255)' },
  { name: '기기가 다크 모드', colorScheme: 'dark', background: 'rgb(23, 27, 33)' },
  { name: '다크 모드를 저장한 라이트 모드 기기', colorScheme: 'light', saved: 'dark', background: 'rgb(23, 27, 33)' },
]) {
  test(`이력서를 불러오는 동안에도 이력서와 같은 배경을 보여 준다: ${name}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    if (saved) await page.addInitScript(theme => localStorage.setItem('resume-theme', theme), saved);
    const releases = {};
    const hold = async (key, pattern) => {
      const released = new Promise(resolve => { releases[key] = resolve; });
      await page.route(pattern, async route => { await released; await route.continue(); });
    };
    await hold('page', /assets\/Resume-.*\.js/);
    await hold('app', /assets\/index-.*\.js/);

    await page.goto(frontend.resume, { waitUntil: 'commit' });
    const body = page.locator('body');
    await expect(body).toHaveCSS('background-color', background);
    const notice = page.locator('.access_notice');
    await expect(notice).toHaveCSS('background-color', background);
    releases.app();
    await page.waitForResponse(/assets\/index-.*\.js/);
    await expect(notice).toHaveCSS('background-color', background);
    releases.page();
    await expect(page.locator('.profile_name')).toBeVisible();
    await expect(body).toHaveCSS('background-color', background);
    await expect(page.locator('html')).not.toHaveAttribute('data-loading-theme');
  });
}

test('이력서에 필요한 파일을 앱 스크립트를 기다리지 않고 받는다', async ({ page, request }) => {
  for (const { resume } of Object.values(routes)) {
    await page.goto(resume);
    await page.locator('.project_item').first().waitFor();
    const files = await page.evaluate(() => performance.getEntriesByType('resource')
      .map(({ name }) => new URL(name).pathname)
      .filter(name => /^\/assets\/.*\.(js|css)$/.test(name)));
    const html = await (await request.get(resume)).text();
    expect(files.length).toBeGreaterThan(3);
    expect(files.filter(file => !html.includes(`"${file}"`))).toEqual([]);
  }
});

test('불러오는 안내를 다시 그리지 않고 이력서를 바로 보여 준다', async ({ page }) => {
  await page.addInitScript(() => {
    window.notices = 0;
    new MutationObserver(records => records.forEach(({ addedNodes }) => addedNodes.forEach(node => {
      if (node.matches?.('.access_notice')) window.notices += 1;
    }))).observe(document, { childList: true, subtree: true });
  });
  for (const { resume } of Object.values(routes)) {
    await page.goto(resume);
    await page.locator('.project_item').first().waitFor();
    expect(await page.evaluate(() => window.notices)).toBe(1);
  }
});

test('이력서 파일을 받지 못하면 안내를 보여 준다', async ({ page }) => {
  await page.route(/assets\/Resume-.*\.js/, route => route.abort());
  await page.goto(frontend.resume);
  await expect(page.getByRole('alert')).toHaveText('페이지를 불러오지 못했습니다. 새로고침해 주세요.');
});

test('글꼴 서버에 연결할 수 없어도 본문을 보여 준다', async ({ page }) => {
  await page.route(/cdn\.jsdelivr\.net/, route => route.abort());
  await page.goto(frontend.resume);
  await expect(page.locator('.profile_name')).toBeVisible();
  await page.goto(frontend.portfolio);
  await expect(page.locator('.about_name')).toBeVisible();
});
