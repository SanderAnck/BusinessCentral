// Astro-integratie die na de build een service worker genereert
// met een precache-lijst van ALLE bestanden in dist/. Zo werkt de app
// volledig offline na het eerste bezoek.
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

export default function serviceWorker() {
  let base = '/';
  return {
    name: 'ala-service-worker',
    hooks: {
      'astro:config:done': ({ config }) => {
        base = config.base.endsWith('/') ? config.base : config.base + '/';
      },
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = (await walk(root)).filter((f) => !f.endsWith('sw.js') && !f.endsWith('.map'));
        const hash = createHash('sha256');
        const urls = [];
        for (const file of files.sort()) {
          hash.update(await readFile(file));
          let rel = path.relative(root, file).split(path.sep).join('/');
          if (rel === 'index.html') rel = '';
          else if (rel.endsWith('/index.html')) rel = rel.slice(0, -'index.html'.length);
          urls.push(base + rel);
        }
        const version = hash.digest('hex').slice(0, 12);
        const template = await readFile(new URL('./sw-template.js', import.meta.url), 'utf8');
        const sw = template
          .replace('__VERSION__', version)
          .replace('__BASE__', base)
          .replace('__PRECACHE__', JSON.stringify(urls));
        await writeFile(path.join(root, 'sw.js'), sw);
        const size = (await Promise.all(files.map((f) => stat(f)))).reduce((s, x) => s + x.size, 0);
        logger.info(`sw.js: ${urls.length} bestanden (${Math.round(size / 1024)} kB) in precache, versie ${version}`);
      },
    },
  };
}
