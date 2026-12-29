import { use } from 'react';
import LocaleContext from './LocaleContext';
import ReadingPosition from './ReadingPosition';
import loadLocale from './loadLocale';

// 페이지에 현재 언어의 문구와 데이터를 전달한다.
// 언어를 바꿔도 같은 컴포넌트를 유지하므로 스크롤, 포커스, 3D 배경이 초기화되지 않는다.
export default function withLocale(Page) {
  return function LocalizedPage({ locale, ...props }) {
    const content = use(loadLocale(locale));
    return (
      <LocaleContext.Provider value={content}>
        <ReadingPosition locale={locale}>
          <Page {...props} />
        </ReadingPosition>
      </LocaleContext.Provider>
    );
  };
}
