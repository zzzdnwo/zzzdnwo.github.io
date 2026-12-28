const { defineConfig } = require('@playwright/test');

const baseURL = 'http://127.0.0.1:4176';

module.exports = defineConfig({
  testDir: './tests/e2e',
  workers: 1,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: {
    baseURL,
    channel: 'chrome',
    viewport: { width: 1366, height: 900 },
    contextOptions: { reducedMotion: 'reduce' },
    locale: 'ko-KR',
  },
  webServer: {
    command: 'node scripts/preview.cjs 4176',
    url: baseURL,
    reuseExistingServer: false,
  },
});
