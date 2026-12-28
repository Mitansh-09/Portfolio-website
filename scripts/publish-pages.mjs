import { cp, mkdir, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
await mkdir(new URL('assets/', root), { recursive: true });
await cp(new URL('assets/', dist), new URL('assets/', root), { recursive: true });
for (const name of ['index.html', 'favicon.png', 'hero-sculpture.webp', 'queuewise-customer.webp', 'queuewise-staff.webp']) {
  await cp(new URL(name, dist), new URL(name, root));
}
await writeFile(new URL('.nojekyll', root), '');
