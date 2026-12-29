import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [tailwindcss()],
  root: 'src',
  publicDir: '../public',
  base: '/Portfolio-website/',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
});
