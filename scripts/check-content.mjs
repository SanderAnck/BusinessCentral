// Build-check voor hoofdstukken: faalt als verplichte frontmatter of
// verplichte secties (FastTabs) ontbreken. Toont ook het aantal woorden.
// Gebruik: node scripts/check-content.mjs
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'yaml';

const ROOT = new URL('../src/content/chapters/', import.meta.url).pathname;
const REQUIRED_FM = ['id', 'module', 'titel', 'duur', 'niveau', 'leerdoelen', 'tags', 'bronnen', 'quiz'];
// "Leerdoel" komt uit de frontmatter (leerdoelen) en wordt door de layout getoond.
const REQUIRED_TABS = ['Brug vanuit functioneel', 'Uitleg', 'Visueel', 'Codevoorbeeld', 'Lees de code', 'Mini-quiz', 'In je job', 'Samenvatting'];
const MIN_WORDS = 450;
const MAX_WORDS = 950;

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full)));
    else if (e.name.endsWith('.mdx')) out.push(full);
  }
  return out;
}

const countWords = (body) =>
  body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/g, ' ')
    .replace(/<\/?[A-Za-z][^>]*>/g, ' ')
    .replace(/^import .*$/gm, ' ')
    .split(/\s+/)
    .filter((w) => /[A-Za-zÀ-ÿ]/.test(w)).length;

const files = (await walk(ROOT)).sort();
const errors = [];
const warnings = [];
const ids = new Map();
let total = 0;

for (const file of files) {
  const rel = path.relative(ROOT, file);
  const src = await readFile(file, 'utf8');
  const m = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) { errors.push(`${rel}: geen frontmatter gevonden`); continue; }
  let fm;
  try { fm = parse(m[1]); } catch (e) { errors.push(`${rel}: ongeldige YAML (${e.message})`); continue; }
  for (const key of REQUIRED_FM) {
    const v = fm?.[key];
    if (v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0)) errors.push(`${rel}: verplichte frontmatter "${key}" ontbreekt`);
  }
  for (const key of ['leerdoelen', 'tags']) {
    if (Array.isArray(fm?.[key]) && fm[key].some((x) => typeof x !== 'string')) errors.push(`${rel}: "${key}" mag alleen tekst bevatten (zet quotes rond tekst met een dubbelpunt)`);
  }
  if (typeof fm?.titel !== 'string' && fm?.titel !== undefined) errors.push(`${rel}: "titel" moet tekst zijn`);
  if (fm?.id) {
    if (ids.has(fm.id)) errors.push(`${rel}: id "${fm.id}" wordt ook gebruikt in ${ids.get(fm.id)}`);
    ids.set(fm.id, rel);
    if (fm.module !== undefined && !String(fm.id).startsWith(`${fm.module}.`)) errors.push(`${rel}: id "${fm.id}" past niet bij module ${fm.module}`);
  }
  for (const [i, q] of (fm?.quiz ?? []).entries()) {
    if (!(q.juist >= 0 && q.juist < (q.opties?.length ?? 0))) errors.push(`${rel}: quizvraag ${i + 1} heeft een ongeldige "juist"-index`);
  }
  const body = m[2];
  const tabs = [...body.matchAll(/<FastTab\s+title="([^"]+)"/g)].map((x) => x[1]);
  let last = -1;
  for (const t of REQUIRED_TABS) {
    const at = tabs.indexOf(t);
    if (at === -1) errors.push(`${rel}: verplichte sectie <FastTab title="${t}"> ontbreekt`);
    else if (at < last) errors.push(`${rel}: sectie "${t}" staat niet in de juiste volgorde`);
    else last = at;
  }
  if (!/<Quiz\s/.test(body)) errors.push(`${rel}: <Quiz> ontbreekt in de Mini-quiz`);
  if (!/<Termen\s/.test(body)) errors.push(`${rel}: <Termen> ontbreekt in de Samenvatting`);
  const words = countWords(body);
  total += words;
  if (words < MIN_WORDS || words > MAX_WORDS) warnings.push(`${rel}: ${words} woorden (richtlijn ${MIN_WORDS}–${MAX_WORDS})`);
  if (process.argv.includes('--verbose')) console.log(`${String(words).padStart(5)}  ${rel}`);
}

for (const w of warnings) console.warn(`waarschuwing: ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`FOUT: ${e}`);
  console.error(`\n${errors.length} fout(en) in ${files.length} hoofdstukken.`);
  process.exit(1);
}
console.log(`Content-check OK: ${files.length} hoofdstukken, ${total} woorden.`);
