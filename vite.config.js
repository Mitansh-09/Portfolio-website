import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src',
  publicDir: '../public',
  base: '/Portfolio-website/',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
});
