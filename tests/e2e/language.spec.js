const { test, expect } = require('@playwright/test');
const { frontend, frontendEn, publisher } = require('../../src/data/routes.json');

const korean = { name: '한국어 (KO)' };
const english = { name: 'English (EN)' };

// 화면 위쪽 35% 지점이 해당 영역의 몇 % 위치인지 구한다.
const getReadingRatio = section => section.evaluate(element => {
  const { top, height } = element.getBoundingClientRect();
  return (window.innerHeight * 0.35 - top) / height;
});

test('언어를 바꿔도 새로고침 없이 읽던 위치, 메뉴, 포커스를 유지한다', async ({ page }) => {
  await page.goto(frontend.portfolio);
  const exp = page.locator('.exp_cont');
  await exp.waitFor();
  await page.evaluate(() => { window.samePage = true; });
  // 위로 조금 스크롤해 고정 메뉴를 표시한다.
  await exp.evaluate(element => {
    const { top, height } = element.getBoundingClientRect();
    window.scrollTo(0, window.scrollY + top + height * 0.6);
  });
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await page.evaluate(() => window.scrollBy(0, -60));
  const switcher = page.locator('.gnb').getByRole('group', { name: '언어 선택' });
  await expect(switcher.getByRole('link', korean)).toHaveAttribute('aria-current', 'true');
  const ratio = await getReadingRatio(exp);

  await switcher.getByRole('link', english).click();
  await expect(page).toHaveURL(frontendEn.portfolio);
  await expect(page).toHaveTitle('Shin Woo Jae | Frontend Developer Portfolio');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('.gnb').getByRole('link', english)).toBeFocused();
  await expect(page.locator('.gnb').getByRole('link', english)).toBeInViewport({ ratio: 1 });
  expect(await getReadingRatio(exp)).toBeCloseTo(ratio, 2);

  await page.goBack();
  await expect(page).toHaveTitle('신우재 | 프론트엔드 개발자 포트폴리오');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ko');
  await expect.poll(() => getReadingRatio(exp)).toBeCloseTo(ratio, 2);
  expect(await page.evaluate(() => window.samePage)).toBe(true);
});

test('영어 이력서는 새로고침해도 유지되고 상세 화면과 포트폴리오 링크도 영어로 이어진다', async ({ page }) => {
  await page.goto(frontend.resume);
  await page.getByRole('link', english).click();
  await expect(page).toHaveURL(frontendEn.resume);
  await page.reload();
  await expect(page).toHaveTitle('Shin Woo Jae | Frontend Developer Resume');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.getByRole('link', { name: 'Portfolio', exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${frontendEn.portfolio}/?$`));

  await page.getByRole('button', { name: /^NewZen Board / }).click();
  const detail = page.getByRole('dialog', { name: 'NewZen Board', exact: true });
  await expect(detail.getByRole('heading', { name: /Troubleshooting/ })).toBeVisible();
  await detail.getByRole('button', { name: 'Login Enlarge' }).click();
  const viewer = page.getByRole('dialog', { name: 'Login enlarged view' });
  await expect(viewer.locator('.viewer_image.ready')).toBeVisible();
  // 언어 이름을 제외하면 화면 어디에도 한국어가 남지 않는다.
  const texts = await page.evaluate(() => {
    const names = [...document.querySelectorAll('#root [aria-label]:not(.language a), #root [alt], #root [data-tip]')]
      .flatMap(element => [element.ariaLabel, element.alt, element.dataset.tip]);
    return [document.querySelector('#root').textContent, ...names].filter(text => /[가-힣]/.test(text ?? ''));
  });
  expect(texts).toEqual([]);
});

test('모바일은 첫 화면 오른쪽 위에서 언어를 바꾼다', async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 852 });
  await page.goto(frontendEn.portfolio);
  const switcher = page.getByRole('group', { name: 'Language' });
  await expect(switcher).toHaveCount(1);
  await expect(switcher).toBeInViewport({ ratio: 1 });
  await switcher.getByRole('link', korean).click();
  await expect(page).toHaveURL(frontend.portfolio);
  await expect(page.getByRole('link', { name: '이력서 열기' })).toHaveAttribute('href', frontend.resume);
});

test('휴대폰에서 영어 상세의 기간과 팀 구성이 잘리지 않는다', async ({ page }) => {
  await page.goto(frontendEn.portfolio);
  await page.locator('.project_trigger').first().waitFor();
  for (const width of [320, 393, 768]) {
    await page.setViewportSize({ width, height: 800 });
    const cards = page.locator('.project_trigger');
    for (let index = 0; index < await cards.count(); index++) {
      await cards.nth(index).press('Enter');
      const header = await page.locator('.detail_header').boundingBox();
      for (const text of await page.locator('.project_info p:visible').all()) {
        const box = await text.boundingBox();
        expect(box.x, `${width}px ${index + 1}번째`).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
        expect(box.y + box.height).toBeLessThanOrEqual(header.y + header.height);
      }
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).toHaveCount(0);
    }
  }
});

test('영어 데이터는 영어로 바꿀 때만 내려받는다', async ({ page }) => {
  const scripts = [];
  page.on('request', request => {
    if (request.resourceType() === 'script') scripts.push(request.url());
  });
  await page.goto(frontend.portfolio);
  await page.getByRole('button', { name: /^뉴젠보드 .*자세히 보기$/ }).click();
  await expect(page.getByRole('dialog').getByRole('heading', { level: 2 })).toBeVisible();
  const getSource = async url => (await page.request.get(url)).text();
  const countEnglish = async () => (await Promise.all(scripts.map(getSource)))
    .filter(source => source.includes('Renewal of a program manual website')).length;
  expect(scripts.length).toBeGreaterThan(0);
  expect(await countEnglish()).toBe(0);

  await page.keyboard.press('Escape');
  await page.locator('.gnb').getByRole('link', english).press('Enter');
  await expect(page.getByRole('button', { name: /^NewZen Board / })).toBeAttached();
  expect(await countEnglish()).toBe(1);
});

test('번역이 없는 퍼블리셔 화면에는 언어 버튼이 없다', async ({ page }) => {
  for (const path of [publisher.portfolio, publisher.resume]) {
    await page.goto(path);
    await expect(page.locator('.exp_list, .project_list').first()).toBeAttached();
    await expect(page.locator('.language')).toHaveCount(0);
  }
});

test('첫 HTML에 페이지의 언어와 다른 언어의 주소를 표시한다', async ({ request }) => {
  const getHtml = async path => (await request.get(`${path}/`)).text();
  for (const key of ['portfolio', 'resume']) {
    for (const { locale, [key]: path } of [frontend, frontendEn]) {
      const html = await getHtml(path);
      expect(html).toContain(`<html lang="${locale}">`);
      expect(html).toContain(`hreflang="ko" href="https://zzzdnwo.github.io${frontend[key]}/"`);
      expect(html).toContain(`hreflang="en" href="https://zzzdnwo.github.io${frontendEn[key]}/"`);
    }
  }
  expect(await getHtml(publisher.portfolio)).not.toContain('hreflang');
  expect(await getHtml(frontendEn.resume)).not.toMatch(/[가-힣]/);
});
