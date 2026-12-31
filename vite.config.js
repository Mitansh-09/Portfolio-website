import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// The shared stylesheet is small enough to ship in the first HTML response.
function inlineStyles() {
  return {
    name: 'inline-portfolio-styles',
    apply: 'build',
    transformIndexHtml(html, { bundle }) {
      return html.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (tag, href) => {
        const file = Object.values(bundle).find(item => href.endsWith('/' + item.fileName));
        return file?.type === 'asset' ? '<style>' + file.source + '</style>' : tag;
      });
    },
  };
}

export default defineConfig({
  plugins: [tailwindcss(), inlineStyles()],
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
