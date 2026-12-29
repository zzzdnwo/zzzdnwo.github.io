import { isValidElement } from 'react';
import korean from '../../data/profiles';
import koreanDetails from '../../data/projectDetails';
import koreanMessages from '../ko/messages';
import messages from './messages';
import profiles from './profiles';
import details from './projectDetails';

const hangul = /[가-힣]/;

// 화면에 표시되는 문구를 모두 [위치, 문구]로 펼친다.
function getTexts(value, path = '') {
  if (typeof value === 'string') return [[path, value]];
  if (typeof value === 'function') return [[path, value('{name}')]];
  if (isValidElement(value)) return getTexts(value.props.children, path);
  if (Array.isArray(value)) return value.flatMap((item, index) => getTexts(item, `${path}[${item?.id ?? index}]`));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) => getTexts(item, path ? `${path}.${key}` : key));
  }
  return [];
}

// 문구를 자리 표시로 바꿔 항목의 이름과 개수만 비교한다. 문단 안의 강조와 줄바꿈은 언어마다 달라도 된다.
function getShape(value) {
  if (Array.isArray(value)) return value.map(getShape);
  if (value && typeof value === 'object' && !isValidElement(value)) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, getShape(item)]));
  }
  return typeof value;
}

function getProfileContent({ translation, showJob, ...profile }) {
  return profile;
}

test('영어 화면에 번역하지 않은 한국어가 남아 있지 않다', () => {
  const missing = getTexts({ messages, profile: profiles.frontendEn, details })
    .filter(([, text]) => hangul.test(text));
  expect(missing).toEqual([]);
});

test('영어 문구의 항목과 개수가 한국어와 같다', () => {
  expect(getShape(messages)).toEqual(getShape(koreanMessages));
  expect(getShape(getProfileContent(profiles.frontendEn))).toEqual(getShape(getProfileContent(korean.frontend)));
  expect(getShape(details)).toEqual(getShape(koreanDetails));
});

test('링크, 이미지, 기술 이름은 두 언어가 같은 데이터를 사용한다', () => {
  for (const [id, detail] of Object.entries(details)) {
    const original = koreanDetails[id];
    expect(detail.stacks).toBe(original.stacks);
    expect(detail.screens.map(screen => screen.src)).toEqual(original.screens.map(screen => screen.src));
  }
  expect(profiles.frontendEn.projects.map(project => project.goUrl)).toEqual(korean.frontend.projects.map(project => project.goUrl));
});
