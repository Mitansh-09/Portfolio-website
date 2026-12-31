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
        home: resolve(import.meta.dirname, 'src/index.html'),
        certifications: resolve(import.meta.dirname, 'src/certifications/index.html'),
      },
    },
    outDir: '../dist',
    emptyOutDir: true,
  },
});
