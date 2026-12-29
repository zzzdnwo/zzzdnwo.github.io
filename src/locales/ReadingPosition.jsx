import React from 'react';

const sectionSelector = '.about, .stack_cont, .project_cont, .exp_cont, .contact, .resume_content > section';
const getReadingLine = () => window.innerHeight * 0.35;

// 언어마다 글 길이가 다르므로, 읽던 영역에서 같은 비율의 지점이 화면의 같은 높이에 오도록 맞춘다.
// 화면이 바뀌기 직전의 위치를 읽어야 해서 getSnapshotBeforeUpdate를 사용한다.
export default class ReadingPosition extends React.Component {
  getSnapshotBeforeUpdate(previous) {
    if (previous.locale === this.props.locale) return null;
    const line = getReadingLine();
    const section = [...document.querySelectorAll(sectionSelector)]
      .filter(element => element.getBoundingClientRect().top <= line)
      .pop();
    if (!section) return null;
    const { top, height } = section.getBoundingClientRect();
    return { section, ratio: (line - top) / height };
  }

  componentDidUpdate(previousProps, previousState, position) {
    if (!position?.section.isConnected) return;
    const { top, height } = position.section.getBoundingClientRect();
    window.scrollBy({ top: top + height * position.ratio - getReadingLine(), behavior: 'instant' });
  }

  render() {
    return this.props.children;
  }
}
