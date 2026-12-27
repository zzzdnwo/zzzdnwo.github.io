import { MathUtils, Object3D } from 'three';

export const plateCount = 35;
const turn = 2 * Math.PI;

// 원본의 복제 효과를 측정해 약 5초 간격으로 정리한 근삿값(천분율).
// 카메라에 보이는 18번부터 34번, 0번, 1번 순서로 회전과 크기에 함께 적용합니다.
const samples = [
  [570, 604, 516, 460, 413, 412, 439, 487, 574, 506, 599, 661, 614, 611, 581, 516, 489, 423, 465],
  [570, 607, 499, 455, 413, 409, 437, 507, 562, 515, 609, 666, 616, 613, 586, 517, 491, 423, 465],
  [565, 612, 487, 449, 423, 412, 431, 540, 537, 527, 621, 664, 609, 610, 588, 513, 489, 423, 465],
  [590, 585, 479, 446, 430, 430, 438, 577, 522, 539, 632, 662, 605, 609, 594, 511, 488, 423, 465],
  [605, 513, 464, 423, 425, 445, 451, 604, 506, 554, 641, 657, 601, 608, 599, 509, 487, 423, 465],
  [610, 489, 450, 413, 411, 443, 469, 606, 498, 568, 649, 651, 599, 609, 603, 508, 486, 423, 465],
  [590, 484, 450, 424, 409, 433, 504, 579, 500, 582, 654, 640, 598, 609, 605, 507, 484, 423, 465],
  [520, 470, 438, 430, 428, 433, 543, 546, 512, 594, 659, 630, 602, 610, 605, 506, 483, 423, 465],
  [485, 452, 413, 421, 445, 446, 583, 528, 527, 610, 663, 623, 607, 608, 602, 505, 481, 423, 465],
  [480, 450, 421, 407, 441, 463, 608, 510, 540, 625, 664, 619, 611, 602, 596, 504, 479, 423, 465],
  [495, 439, 430, 418, 432, 501, 596, 499, 558, 637, 665, 616, 614, 597, 589, 504, 478, 423, 465],
];

export function pingPong(seconds, duration) {
  return 1 - Math.abs((seconds / duration) % 2 - 1);
}

function strength(index, progress) {
  const column = (index + plateCount - 18) % plateCount;
  // 화면에 보이지 않는 뒷면의 판은 번호에 따라 완만하게 변화시킵니다.
  if (column >= samples[0].length) return 0.5 + 0.08 * Math.sin(index * 1.6 + progress);
  const frame = progress * (samples.length - 1);
  const i = Math.min(Math.floor(frame), samples.length - 2);
  return MathUtils.lerp(samples[i][column], samples[i + 1][column], frame - i) / 1000;
}

export function createPlateMotion(mesh) {
  const plate = new Object3D();
  const angles = Array.from({ length: plateCount }, (_, i) => turn * i / plateCount);
  return seconds => {
    const progress = pingPong(seconds, 50);
    for (let i = 0; i < plateCount; i++) {
      const angle = angles[i];
      const amount = progress * strength(i, progress);
      plate.position.set(150 * Math.cos(angle), 0, -150 * Math.sin(angle));
      plate.rotation.set(0, angle + MathUtils.degToRad(10 + 25 * amount), turn * 10 * amount);
      plate.scale.set(1 + amount * 0.96, 1 + amount * 0.2, 1);
      plate.updateMatrix();
      mesh.setMatrixAt(i, plate.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
}
