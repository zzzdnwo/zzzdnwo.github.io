import { useState } from 'react';
import { useLocale } from '../locales/LocaleContext';

const getParts = screen => screen.parts ?? [screen.src];

export default function ViewerImage({ screen, nextScreen }) {
  const { viewer } = useLocale().messages;
  const [status, setStatus] = useState('loading');
  const { label, thumbnail, width, height } = screen;
  const ready = status === 'ready';
  // 세로로 긴 화면은 첫 조각을 먼저 표시하고 나머지는 스크롤할 때 불러온다.
  const parts = ready ? getParts(screen) : getParts(screen).slice(0, 1);

  async function handleLoad(event) {
    // 디코딩까지 마친 뒤 미리보기와 교체해 빈 화면이 깜빡이지 않게 한다.
    await event.currentTarget.decode?.().catch(() => {});
    setStatus('ready');
    if (nextScreen && !nextScreen.isVideo) new Image().src = getParts(nextScreen)[0];
  }

  return (
    <div
      className={`viewer_image ${status}`}
      style={ready ? undefined : { backgroundImage: `url("${thumbnail}")` }}
    >
      {status === 'loading' && (
        <p className="viewer_loading" role="status"><span className="sr-only">{viewer.loading}</span></p>
      )}
      {status === 'error' && (
        <p className="viewer_error" role="alert">{viewer.error}</p>
      )}
      {status !== 'error' && parts.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={index === 0 ? viewer.image(label) : ''}
          width={width}
          height={height}
          style={width && { width: `min(var(--viewer-width), ${width}px)` }}
          loading={index === 0 ? undefined : 'lazy'}
          onLoad={index === 0 ? handleLoad : undefined}
          onError={index === 0 ? () => setStatus('error') : undefined}
        />
      ))}
    </div>
  );
}
