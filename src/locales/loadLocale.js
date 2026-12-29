const loaders = {
  ko: () => import('./ko'),
  en: () => import('./en'),
};
const requests = {};

// 현재 언어의 문구와 데이터만 내려받는다. use가 같은 Promise를 읽을 수 있도록 요청을 재사용한다.
export default function loadLocale(locale) {
  requests[locale] ??= loaders[locale]().then(module => module.default);
  return requests[locale];
}

// 언어 링크를 누르기 전에 미리 받는다. 실패하면 비워 두어 실제로 이동할 때 다시 요청한다.
export function preloadLocale(locale) {
  const request = loadLocale(locale);
  request.catch(() => {
    if (requests[locale] === request) delete requests[locale];
  });
}
