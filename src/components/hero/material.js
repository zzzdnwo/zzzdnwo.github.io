import { ShaderMaterial, Vector3 } from 'three';

export function createFilm() {
  return new ShaderMaterial({
    uniforms: {
      lightPosition: { value: new Vector3() },
      lightColor: { value: new Vector3() },
    },
    vertexShader: `
      varying vec3 worldPoint;
      varying vec3 worldNormal;
      void main() {
        mat4 transform = modelMatrix * instanceMatrix;
        mat3 basis = mat3(transform);
        // 인스턴스별 비균일 확대에 맞춰 법선의 길이를 보정합니다.
        vec3 squared = vec3(dot(basis[0], basis[0]), dot(basis[1], basis[1]), dot(basis[2], basis[2]));
        worldNormal = normalize(basis * (normal / squared));
        vec4 point = transform * vec4(position, 1.0);
        worldPoint = point.xyz;
        gl_Position = projectionMatrix * viewMatrix * point;
      }
    `,
    fragmentShader: `
      varying vec3 worldPoint;
      varying vec3 worldNormal;
      uniform vec3 lightPosition;
      uniform vec3 lightColor;

      void main() {
        vec3 n = normalize(worldNormal);
        vec3 v = normalize(cameraPosition - worldPoint);
        float incidence = max(0.0, dot(n, v));
        // 박막의 시선 각도에 따른 밝기 띠와 금빛 가장자리
        // 픽셀보다 촘촘한 가장자리 반사 무늬를 완화합니다.
        float filterWidth = fwidth(incidence);
        float contrast = 1.0 - smoothstep(0.02, 0.21, filterWidth);
        float band = max(0.0, 0.425 + 0.575 * contrast * cos(incidence * 30.0));
        vec3 gold = normalize(vec3(-65.86, -232.32, 328.13) - worldPoint);
        float cone = smoothstep(0.866, 0.914, dot(-gold, vec3(0.972, 0.053, -0.229)));
        float rim = smoothstep(0.08, 0.18, incidence) * (1.0 - smoothstep(0.18, 0.245, incidence));
        vec3 tint = mix(vec3(1.0), vec3(1.05, 1.015, 0.64), rim * cone);
        vec3 light = normalize(lightPosition - worldPoint);
        float sheen = pow(max(dot(reflect(-light, n), v), 0.0), 12.0);
        // 은색 면에 모이는 반사광과 가장자리의 부드러운 번짐을 한 패스에서 처리합니다.
        float silver = smoothstep(0.39, 0.44, incidence) * (1.0 - smoothstep(0.45, 0.52, incidence));
        float glint = 1.0 - smoothstep(0.0, 0.028, abs(incidence - 0.215));
        float edge = 1.0 - smoothstep(183.0, 234.0, worldPoint.z);
        float exposure = smoothstep(-370.0, -288.0, worldPoint.y);
        float gleam = silver * edge * exposure * 0.68;
        gleam += glint * cone * (1.0 - smoothstep(215.0, 253.0, worldPoint.z)) * 0.42;
        vec3 color = vec3(0.014) + tint * band * 0.38 + lightColor * sheen * 0.06;
        color += gleam * contrast + (1.0 - contrast) * 0.035;
        gl_FragColor = vec4(color, 1.0);
      }
    `,
  });
}
