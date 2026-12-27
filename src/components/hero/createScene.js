import {
  DynamicDrawUsage, Euler, InstancedMesh, MathUtils, PerspectiveCamera, Scene,
  Vector2, Vector3, WebGLRenderer,
} from 'three';
import { createFilm } from './material.js';
import { createPlateMotion, pingPong, plateCount } from './motion.js';
import { createPlate } from './plate.js';

export function createScene(canvas) {
  const renderer = new WebGLRenderer({ canvas, antialias: true });
  renderer.setClearColor(0x030304);
  const scene = new Scene();
  const camera = new PerspectiveCamera(45, 1, 70, 100000);
  camera.position.set(184.286, -48.107, 25.797);
  camera.rotation.set(...[-140.104, -12.758, -138.908].map(MathUtils.degToRad));
  const base = camera.quaternion.clone();
  const pivot = camera.getWorldDirection(new Vector3()).multiplyScalar(735.09).add(camera.position);
  const offset = new Euler();
  const pointer = new Vector2();
  const tilt = new Vector2();

  const film = createFilm();
  const plates = new InstancedMesh(createPlate(), film, plateCount);
  plates.instanceMatrix.setUsage(DynamicDrawUsage);
  plates.position.set(119.882, -375.169, 148.987);
  plates.rotation.set(...[-17.764, 39.979, 150.481].map(MathUtils.degToRad));
  plates.frustumCulled = false;
  scene.add(plates);
  const movePlates = createPlateMotion(plates);
  const lightStart = new Vector3(-259.406, 93.802, -341.999);
  const lightEnd = new Vector3(1390.78, -237.96, 443.41);
  const purple = new Vector3(0.553, 0.226, 0.888);
  const red = new Vector3(0.846, 0.189, 0.189);

  // 모바일에서는 원본 고밀도 장면과 동일하게 픽셀 비율을 최대 2로 제한합니다.
  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    if (renderer.getPixelRatio() !== ratio) renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function onPointerMove(event) {
    if (event.pointerType === 'touch') return;
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    pointer.set(
      2 * (event.clientX - bounds.left) / bounds.width - 1,
      1 - 2 * (event.clientY - bounds.top) / bounds.height,
    );
  }

  function resetPointer() {
    pointer.set(0, 0);
  }

  function draw(seconds, dt = 0) {
    movePlates(seconds);
    const phase = pingPong(seconds, 5);
    const weight = phase < 0.5 ? 2 * phase ** 2 : 1 - 2 * (1 - phase) ** 2;
    film.uniforms.lightPosition.value.lerpVectors(lightStart, lightEnd, weight);
    film.uniforms.lightColor.value.lerpVectors(purple, red, weight);
    tilt.lerp(pointer, 1 - Math.exp(-7 * dt));
    const { x, y } = tilt;
    // 원본에서 화면 오른쪽과 위쪽으로 마우스를 옮겼을 때의 카메라 회전량(라디안).
    offset.set(0.007 * x + 0.059 * y, -0.094 * x - 0.006 * y, -0.058 * x + 0.019 * y);
    camera.quaternion.setFromEuler(offset).premultiply(base);
    camera.position.set(0, 0, 735.09).applyQuaternion(camera.quaternion).add(pivot);
    renderer.render(scene, camera);
  }

  let playing = false;
  let contextLost = false;
  let frame = null;
  let previous = null;
  let elapsed = 0;
  function animate(now) {
    const dt = previous === null ? 0 : (now - previous) / 1000;
    previous = now;
    elapsed += dt;
    draw(elapsed, dt);
    frame = requestAnimationFrame(animate);
  }

  function play() {
    playing = true;
    if (!contextLost && frame === null) frame = requestAnimationFrame(animate);
  }

  function pauseFrame() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    previous = null;
  }

  function stop() {
    playing = false;
    pauseFrame();
    resetPointer();
  }

  function onContextLost(event) {
    event.preventDefault();
    contextLost = true;
    pauseFrame();
    canvas.style.opacity = '0';
  }

  function onContextRestored() {
    contextLost = false;
    canvas.style.opacity = '';
    resize();
    if (playing) play();
  }

  resize();
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', onContextRestored);
  window.addEventListener('resize', resize);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerleave', resetPointer);
  return {
    play, stop,
    dispose() {
      stop();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', resetPointer);
      plates.geometry.dispose();
      plates.dispose();
      film.dispose();
      renderer.dispose();
    },
  };
}
