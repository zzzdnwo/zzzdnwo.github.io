import { useState } from 'react';
import { useLocale } from '../locales/LocaleContext';
import ImageModal from './ImageModal';

export default function ProjectGallery({ screens, showHeading = false }) {
  const { gallery } = useLocale().messages;
  const [selectedIndex, setSelectedIndex] = useState(null);
  const grid = <ScreenGrid screens={screens} onSelect={setSelectedIndex} />;

  return (
    <>
      {showHeading ? (
        <section className="project_screen">
          <hgroup>
            <h3>💻 {gallery.title}</h3>
            <p>{gallery.guide}<br />{gallery.copyright}</p>
          </hgroup>
          {grid}
        </section>
      ) : grid}
      <ImageModal images={screens} selectedIndex={selectedIndex} setSelectedIndex={setSelectedIndex} />
    </>
  );
}

function ScreenGrid({ screens, onSelect }) {
  const { gallery } = useLocale().messages;

  return (
    <div className="gridBox">
      {screens.map((screen, index) => (
        <button
          key={screen.src}
          type="button"
          className="screen_item"
          onClick={() => onSelect(index)}
        >
          <img src={screen.thumbnail} alt="" loading="lazy" decoding="async" />
          <span className="item_title">{screen.isVideo && <span aria-hidden="true">▶ </span>}{screen.label}</span>
          <span className="sr-only">{screen.isVideo ? gallery.playVideo : gallery.zoom}</span>
        </button>
      ))}
    </div>
  );
}
