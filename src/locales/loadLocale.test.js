afterEach(() => jest.resetModules());

test('언어 데이터를 미리 받다가 실패하면 실제로 이동할 때 다시 요청한다', async () => {
  let online = false;
  const content = { messages: {} };
  jest.doMock('./en', () => {
    if (!online) throw new Error('offline');
    return { __esModule: true, default: content };
  });
  const { default: loadLocale, preloadLocale } = require('./loadLocale');

  preloadLocale('en');
  await expect(loadLocale('en')).rejects.toThrow('offline');
  online = true;
  await expect(loadLocale('en')).resolves.toBe(content);
  expect(loadLocale('en')).toBe(loadLocale('en'));
});
