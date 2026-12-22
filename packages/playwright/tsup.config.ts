import { defineConfig } from 'tsup';

export default defineConfig({
  entry: { index: 'src/index.ts' },
  format: ['cjs', 'esm'],
  platform: 'node',
  target: 'node18',
  dts: true,
  sourcemap: true,
  external: ['@playwright/test', '@kunbo928/k-wx-runner-core']
});
