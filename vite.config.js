import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [tailwindcss()],
  root: 'src',
  publicDir: '../public',
  base: '/Portfolio-website/',
  build: {
    rolldownOptions: {
      input: {
        undoweb: resolve(import.meta.dirname, 'src/projects/undoweb/index.html'),
        queuewise: resolve(import.meta.dirname, 'src/projects/queuewise/index.html'),
        sanskritenv: resolve(import.meta.dirname, 'src/projects/sanskritenv/index.html'),
        home: resolve(import.meta.dirname, 'src/index.html'),
        certifications: resolve(import.meta.dirname, 'src/certifications/index.html'),
      },
    },
    outDir: '../dist',
    emptyOutDir: true,
  },
});
