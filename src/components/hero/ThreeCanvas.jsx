import { useEffect, useRef } from 'react';
import { createScene } from './createScene';

export default function ThreeCanvas({ playing }) {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    const scene = createScene(canvasRef.current);
    sceneRef.current = scene;
    return () => {
      scene.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (playing) sceneRef.current.play();
    else sceneRef.current.stop();
  }, [playing]);

  return (
    <canvas
      ref={canvasRef}
      className="three_background"
      aria-hidden="true"
      style={{ visibility: playing ? 'visible' : 'hidden' }}
    />
  );
}
