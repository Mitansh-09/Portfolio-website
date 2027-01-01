import { cp, mkdir, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
await mkdir(new URL('assets/', root), { recursive: true });
await cp(new URL('assets/', dist), new URL('assets/', root), { recursive: true });
for (const name of ['index.html', 'about', 'blog', 'sitemap.xml', 'robots.txt', 'drivelegal-preview.jpg', 'project-previews', 'previews', 'credentials', 'certifications', 'projects', 'Mitansh-Dev-Resume.pdf', 'favicon.png', 'hero-sculpture.webp', 'portfolio-preview.jpg', 'queuewise-customer.webp', 'queuewise-staff.webp', 'undoweb-recovery.jpg', 'undoweb-recovery.mp4']) {
  await cp(new URL(name, dist), new URL(name, root), { recursive: true });
}
await writeFile(new URL('.nojekyll', root), '');
