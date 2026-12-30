import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 3000, open: true },
  build: {
    outDir: 'build',
    // build-pages.mjs에서 페이지별로 필요한 파일을 찾을 때 사용한다.
    manifest: true,
    license: { fileName: 'licenses.md' },
    // Three.js는 첫 화면을 표시한 뒤 따로 받는다.
    chunkSizeWarningLimit: 600,
    // 오래된 휴대폰도 지원하도록 기본값보다 넓게 잡는다.
    target: ['chrome88', 'edge88', 'firefox78', 'safari14'],
    // 작은 아이콘만 코드에 포함하고, 글꼴과 WebP는 필요할 때 받도록 파일로 둔다.
    assetsInlineLimit: (file, content) => /\.(png|jpe?g|gif)$/.test(file) && content.length < 10000,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
    include: ['src/**/*.test.{js,jsx}'],
    mockReset: true,
  },
});
