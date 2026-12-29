// 한국어 데이터에서 id가 같은 항목의 문구만 영어로 바꾼다.
// 링크, 이미지, 기술 이름은 함께 쓰며, 번역이 빠진 항목은 한국어로 표시한다. (translations.test.js에서 누락을 검사한다.)
export function localize(items, text = {}) {
  return items.map(item => ({ ...item, ...text[item.id] }));
}

export function localizeDetails(details, sectionTitles, text) {
  return Object.fromEntries(Object.entries(details).map(([id, detail]) => {
    const { items, screens = [], ...content } = text[id] ?? {};
    return [id, {
      ...detail,
      ...content,
      sections: detail.sections.map(section => ({
        ...section,
        title: sectionTitles[section.id] ?? section.title,
        items: localize(section.items, items),
      })),
      screens: detail.screens.map((screen, index) => ({ ...screen, label: screens[index] ?? screen.label })),
    }];
  }));
}
