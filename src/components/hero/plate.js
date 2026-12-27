import { BufferGeometry, Float32BufferAttribute, Shape, Vector2 } from 'three';

// 원본 chips의 베지어 윤곽. 각 행은 제어점 2개와 다음 끝점입니다.
const outline = [
  [-50.103, 12.139, -41.464, 25.869, -34.578, 40.707],
  [-24.938, 61.481, -14.463, 81.999, 1.645, 81.999],
  [15.452, 81.999, 22.036, 65.936, 30.673, 49.078],
  [39.31, 32.22, 50, 14.567, 50, 0],
  [50, -14.567, 42.304, -30.449, 33.282, -45.186],
  [24.259, -59.922, 13.91, -73.511, 0.103, -73.511],
  [-11.403, -73.511, -20.582, -62.665, -29.073, -51.569],
  [-40.961, -36.035, -50.103, -16.995, -50.103, 0],
];

export function createPlate() {
  const shape = new Shape();
  shape.moveTo(-50.103, 0);
  for (const curve of outline) shape.bezierCurveTo(...curve);

  const points = shape.getPoints(12);
  points.pop(); // 닫힌 곡선의 중복 끝점
  const count = points.length;
  const radius = 6.939 / 2;
  const positions = [0, 0, radius, 0, 0, -radius];
  const normals = [0, 0, 1, 0, 0, -1];
  const indices = [];
  const outward = new Vector2();
  const segments = 6;

  // 앞뒷면을 반원 단면으로 연결해 얇은 가장자리에서도 반사가 끊기지 않도록 합니다.
  for (let i = 0; i < count; i++) {
    const next = (i + 1) % count;
    outward.subVectors(points[next], points[(i + count - 1) % count]).normalize();
    outward.set(-outward.y, outward.x);
    const a = 2 + i * (segments + 1);
    const b = 2 + next * (segments + 1);
    indices.push(0, b, a, 1, a + segments, b + segments);
    for (let j = 0; j <= segments; j++) {
      const angle = j * Math.PI / segments;
      const radial = Math.sin(angle);
      const depth = Math.cos(angle);
      const inset = radius * (1 - radial);
      positions.push(points[i].x - inset * outward.x, points[i].y - inset * outward.y, depth * radius);
      normals.push(radial * outward.x, radial * outward.y, depth);
      if (j < segments) indices.push(a + j, b + j, a + j + 1, b + j, b + j + 1, a + j + 1);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new Float32BufferAttribute(normals, 3));
  geometry.setIndex(indices);
  return geometry;
}
