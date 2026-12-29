const { test, expect } = require('@playwright/test');
const { frontend, frontendEn, publisher } = require('../../src/data/routes.json');

const showLight = { name: '라이트 모드로 보기' };
const showDark = { name: '다크 모드로 보기' };
const surface = { light: 'rgb(255, 255, 255)', dark: 'rgb(23, 27, 33)' };

async function expectTheme(page, theme) {
  await expect(page.locator('.resumeCont')).toHaveAttribute('data-theme', theme);
  await expect(page.locator('.resume_content')).toHaveCSS('background-color', surface[theme]);
}

test('기기 설정을 따르다가 직접 고른 화면을 새로고침과 언어 전환 후에도 유지한다', async ({ page }) => {
  await page.goto(frontend.resume);
  await expectTheme(page, 'light');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expectTheme(page, 'dark');

  await page.getByRole('button', showLight).click();
  await expectTheme(page, 'light');
  await expect(page.getByRole('button', showDark)).toBeFocused();
  await page.reload();
  await expectTheme(page, 'light');

  await page.getByRole('button', showDark).press('Enter');
  await expectTheme(page, 'dark');
  await expect(page.getByRole('button', showLight)).toHaveCSS('outline-color', 'rgb(221, 236, 255)');
  await page.emulateMedia({ colorScheme: 'light' });
  await page.getByRole('link', { name: 'English (EN)' }).click();
  await expect(page).toHaveURL(frontendEn.resume);
  await expect(page.getByRole('button', { name: 'Switch to light mode' })).toBeVisible();
  await expectTheme(page, 'dark');
  await page.goto(publisher.resume);
  await expectTheme(page, 'dark');
});

test('다크 모드에서 인쇄해도 밝은 배경과 어두운 글자로 나온다', async ({ page }) => {
  const getColors = () => page.locator('.resumeCont').evaluate(root =>
    [root, ...root.querySelectorAll('main *')]
      .filter(element => element.getClientRects().length)
      .map(element => {
        const { color, backgroundColor, borderColor } = getComputedStyle(element);
        return [element.className, color, backgroundColor, borderColor].join(' ');
      }));
  await page.goto(frontend.resume);
  await page.emulateMedia({ media: 'print', colorScheme: 'light' });
  await expect(page.locator('.resume_tools')).toBeHidden();
  const light = await getColors();
  await page.emulateMedia({ media: 'screen', colorScheme: 'dark' });
  await expectTheme(page, 'dark');
  expect(await getColors()).not.toEqual(light);
  await page.emulateMedia({ media: 'print', colorScheme: 'dark' });
  expect(await getColors()).toEqual(light);
});

test('저장소를 쓸 수 없는 브라우저에서도 이력서를 표시하고 화면을 바꾼다', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('denied', 'SecurityError'); } });
  });
  await page.goto(frontend.resume);
  await expectTheme(page, 'light');
  await page.getByRole('button', showDark).click();
  await expectTheme(page, 'dark');
});

test('포트폴리오 화면은 기기의 다크 모드 설정에 영향을 받지 않는다', async ({ page }) => {
  const getColors = () => page.locator('main').evaluate(root => [...root.querySelectorAll('*')].map(element => {
    const { color, backgroundColor, colorScheme } = getComputedStyle(element);
    return [color, backgroundColor, colorScheme].join(' ');
  }));
  await page.goto(frontend.portfolio);
  await page.locator('.exp_list').waitFor();
  const light = await getColors();
  await page.emulateMedia({ colorScheme: 'dark' });
  expect(await getColors()).toEqual(light);
});
