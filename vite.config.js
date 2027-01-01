import { readdirSync } from 'node:fs';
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
      input: readdirSync(resolve(import.meta.dirname, 'src'), {recursive:true})
        .filter(file => file === 'index.html' || file.endsWith('/index.html'))
        .map(file => resolve(import.meta.dirname, 'src', file)),
    },
    outDir: '../dist',
    emptyOutDir: true,
  },
});
