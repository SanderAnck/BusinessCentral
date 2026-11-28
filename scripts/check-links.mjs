// Linkchecker voor de gebouwde site (dist/). Controleert alle interne links
// (href/src) en ankers (#id). Faalt als een link naar een onbestaande pagina wijst.
// Met --external worden ook externe links gecontroleerd (vraagt internet).
// Gebruik: node scripts/check-links.mjs [--external]
import { readdir, readFile, access } from 'node:fs/promises';
import path from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const BASE = (process.env.BASE_PATH || '/BusinessCentral').replace(/\/$/, '') + '/';

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full)));
    else if (e.name.endsWith('.html')) out.push(full);
  }
  return out;
}
const exists = (p) => access(p).then(() => true, () => false);

const pages = await walk(DIST);
const idsByFile = new Map();
const html = new Map();
for (const f of pages) {
  const src = await readFile(f, 'utf8');
  html.set(f, src);
  idsByFile.set(f, new Set([...src.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

const errors = [];
const external = new Set();
for (const [file, src] of html) {
  const rel = path.relative(DIST, file);
  const markup = src.replace(/<script[\s\S]*?<\/script>/g, '');
  const links = [...markup.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&'));
  for (const link of links) {
    if (/^(mailto:|tel:|data:|javascript:)/.test(link)) continue;
    if (/^https?:\/\//.test(link)) { external.add(link); continue; }
    const [pathPart, hash] = link.split('#');
    let target;
    if (pathPart === '') target = file;
    else if (pathPart.startsWith('/')) {
      if (!pathPart.startsWith(BASE)) { errors.push(`${rel}: link buiten de base-path: ${link}`); continue; }
      target = path.join(DIST, pathPart.slice(BASE.length));
    } else target = path.join(path.dirname(file), pathPart);
    if (target.endsWith('/') || !path.extname(target)) target = path.join(target, 'index.html');
    if (!(await exists(target))) { errors.push(`${rel}: kapotte link ${link}`); continue; }
    if (hash && target.endsWith('.html') && idsByFile.has(target) && !idsByFile.get(target).has(decodeURIComponent(hash))) {
      // Ankers naar dynamische inhoud (bv. #mini-quiz) bestaan wel; enkel statische ids worden gecontroleerd.
      errors.push(`${rel}: anker #${hash} bestaat niet in ${path.relative(DIST, target)}`);
    }
  }
}

if (process.argv.includes('--external')) {
  for (const url of external) {
    try {
      const res = await fetch(url, { method: 'GET', redirect: 'follow' });
      if (res.status >= 400) errors.push(`extern: ${res.status} ${url}`);
    } catch (e) {
      errors.push(`extern: niet bereikbaar ${url} (${e.message})`);
    }
  }
}

if (errors.length) {
  for (const e of errors) console.error(`FOUT: ${e}`);
  console.error(`\n${errors.length} kapotte link(s).`);
  process.exit(1);
}
console.log(`Linkcheck OK: ${pages.length} pagina's, ${external.size} externe links${process.argv.includes('--external') ? ' gecontroleerd' : ' (niet gecontroleerd, gebruik --external)'}.`);
