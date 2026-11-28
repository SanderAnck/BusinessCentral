// Genereert de PNG-iconen uit public/favicon.svg (eenmalig, met Playwright).
// Gebruik: node scripts/make-icons.mjs
import { createRequire } from 'node:module';
// Playwright is geen dependency van het project; installeer het tijdelijk indien nodig.
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFile } from 'node:fs/promises';

const svg = await readFile(new URL('../public/favicon.svg', import.meta.url), 'utf8');
const browser = await chromium.launch();
const page = await browser.newPage();
const make = async (size, file, maskable = false) => {
  await page.setViewportSize({ width: size, height: size });
  const inner = maskable
    ? `<div style="width:${size}px;height:${size}px;background:#00807a;display:grid;place-items:center"><div style="width:${size * 0.72}px;height:${size * 0.72}px">${svg.replace('rx="12"', 'rx="0"')}</div></div>`
    : `<div style="width:${size}px;height:${size}px">${svg}</div>`;
  await page.setContent(`<html><body style="margin:0;background:transparent">${inner}<style>svg{width:100%;height:100%;display:block}</style></body></html>`);
  await page.screenshot({ path: new URL(`../public/icons/${file}`, import.meta.url).pathname, omitBackground: !maskable });
};
await make(192, 'icon-192.png');
await make(512, 'icon-512.png');
await make(512, 'icon-maskable-512.png', true);
// Apple: geen transparantie
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(`<html><body style="margin:0;background:#00807a">${svg.replace('rx="12"', 'rx="0"')}<style>svg{width:100%;height:100%;display:block}</style></body></html>`);
await page.screenshot({ path: new URL('../public/icons/apple-touch-icon.png', import.meta.url).pathname });
await browser.close();
console.log('Iconen gemaakt in public/icons/');
