import { useState } from 'react';
import ImageModal from './ImageModal';

export default function ProjectGallery({ screens, showHeading = false }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const grid = <ScreenGrid screens={screens} onSelect={setSelectedIndex} />;

  return (
    <>
      {showHeading ? (
        <section className="project_screen">
          <h3>
            💻 작업 화면
            <p>미리보기를 선택하면 이미지나 시연 영상을 크게 볼 수 있습니다. (현재 화면과 다를 수 있습니다.)<br />* 저작권 이슈가 있는 경우 첨부하지 않았습니다.</p>
          </h3>
          {grid}
        </section>
      ) : grid}
      <ImageModal images={screens} selectedIndex={selectedIndex} setSelectedIndex={setSelectedIndex} />
    </>
  );
}

function ScreenGrid({ screens, onSelect }) {
  return (
    <div className="gridBox">
      {screens.map((screen, index) => (
        <button
          key={screen.label}
          type="button"
          className="screen_item"
          onClick={() => onSelect(index)}
        >
          <img src={screen.thumbnail} alt="" loading="lazy" decoding="async" />
          <span className="item_title">{screen.isVideo && <span aria-hidden="true">▶ </span>}{screen.label}</span>
          <span className="sr-only">{screen.isVideo ? '영상 보기' : '확대 보기'}</span>
        </button>
      ))}
    </div>
  );
}
