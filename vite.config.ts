/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// 라이브러리 모드: src/index.ts 하나를 ESM으로 묶고 CSS는 style.css 하나로 뽑는다.
// 타입 선언은 tsc(tsconfig.lib.json)가 따로 만든다.
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'style',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
    sourcemap: true,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['src/test/setup.ts'],
    css: false,
    // 테스트 이름을 한 줄씩 모두 보여 준다
    reporters: ['verbose'],
  },
})
