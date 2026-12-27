import { WebGLRenderer } from 'three';
import { createScene } from './createScene';

// jsdom에는 GPU가 없으므로 렌더러만 교체하고 실제 Three.js 좌표와 행렬을 검사합니다.
jest.mock('three', () => ({ ...jest.requireActual('three'), WebGLRenderer: jest.fn() }));

test('35개의 판은 50초 동안 변형한 후 원위치로 돌아오며 중지 시간은 건너뛴다', () => {
  const canvas = document.createElement('canvas');
  Object.defineProperties(canvas, { clientWidth: { value: 390 }, clientHeight: { value: 844 } });
  const renderer = {
    setClearColor: jest.fn(), getPixelRatio: () => 1, setPixelRatio: jest.fn(),
    setSize: jest.fn(), render: jest.fn(), dispose: jest.fn(),
  };
  WebGLRenderer.mockImplementation(() => renderer);
  let tick;
  const raf = jest.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => {
    tick = callback;
    return 1;
  });
  const cancel = jest.spyOn(window, 'cancelAnimationFrame');
  try {
    const scene = createScene(canvas);
    scene.play();
    tick(0);
    const [world, camera] = renderer.render.mock.calls[0];
    const plates = world.children[0];
    expect(plates.count).toBe(35);
    expect(camera.aspect).toBeCloseTo(390 / 844);
    const positions = () => Array.from(plates.instanceMatrix.array);
    const initial = positions();
    tick(50000);
    expect(positions()).not.toEqual(initial);
    const mid = positions();
    scene.stop();
    expect(cancel).toHaveBeenCalledWith(1);
    scene.play();
    tick(95000);
    expect(positions()).toEqual(mid);
    tick(145000);
    expect(positions()).toEqual(initial);
    canvas.dispatchEvent(new Event('webglcontextlost'));
    expect(canvas.style.opacity).toBe('0');
    canvas.dispatchEvent(new Event('webglcontextrestored'));
    expect(canvas.style.opacity).toBe('');
    scene.dispose();
    expect(renderer.dispose).toHaveBeenCalledTimes(1);
  } finally {
    raf.mockRestore();
    cancel.mockRestore();
  }
});
