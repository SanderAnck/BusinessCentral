// Globale scripts voor elke pagina: thema, codeblokken, uitleg-sheet,
// diagrammen op volledig scherm en de service worker.
import { load, update, toast, type Theme } from './store';

const root = document.documentElement;

export function applySettings() {
  const { theme, font } = load().settings;
  if (theme === 'auto') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', theme);
  root.setAttribute('data-font', font);
  const dark = theme === 'dark' || (theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0f0f0f' : '#1f1f1f');
  document.querySelectorAll<HTMLElement>('[data-theme-icon]').forEach((el) => {
    el.hidden = el.dataset.themeIcon !== (dark ? 'sun' : 'moon');
  });
}

export function setTheme(theme: Theme) {
  update((s) => (s.settings.theme = theme));
  applySettings();
}

function initThemeToggle() {
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const { theme } = load().settings;
    const dark = theme === 'dark' || (theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    setTheme(dark ? 'light' : 'dark');
    toast(dark ? 'Licht thema' : 'Donker thema');
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applySettings);
}

/* ---------- Codeblokken: kopieerknop en regelnummers ---------- */
const langNames: Record<string, string> = { al: 'AL', json: 'JSON', http: 'HTTP', powershell: 'PowerShell', jsonc: 'JSON', xml: 'XML', bash: 'Shell', plaintext: 'Tekst', text: 'Tekst', diff: 'Wijzigingen' };

function enhanceCode() {
  const showLines = load().settings.lineNumbers;
  document.querySelectorAll<HTMLPreElement>('pre.astro-code:not(.enhanced)').forEach((pre) => {
    pre.classList.add('enhanced');
    const wrap = document.createElement('div');
    wrap.className = 'codeblock';
    const bar = document.createElement('div');
    bar.className = 'codeblock__bar';
    const lang = pre.dataset.lang || pre.dataset.language || '';
    const name = document.createElement('span');
    name.className = 'codeblock__name';
    name.textContent = pre.dataset.title || langNames[lang] || lang.toUpperCase();
    const lines = document.createElement('button');
    lines.type = 'button';
    lines.className = 'codeblock__btn';
    lines.textContent = 'Regels';
    lines.setAttribute('aria-pressed', String(showLines));
    lines.setAttribute('aria-label', 'Regels nummeren');
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'codeblock__btn';
    copy.textContent = 'Kopieer';
    bar.append(name, lines, copy);
    pre.parentNode!.insertBefore(wrap, pre);
    wrap.append(bar, pre);
    pre.classList.toggle('show-lines', showLines);

    lines.addEventListener('click', () => {
      const on = !pre.classList.contains('show-lines');
      pre.classList.toggle('show-lines', on);
      lines.setAttribute('aria-pressed', String(on));
    });
    copy.addEventListener('click', async () => {
      const text = Array.from(pre.querySelectorAll('.line'))
        .map((l) => Array.from(l.childNodes).filter((n) => !(n instanceof HTMLElement && n.classList.contains('code-marker'))).map((n) => n.textContent).join(''))
        .join('\n');
      try {
        await navigator.clipboard.writeText(text);
        copy.textContent = 'Gekopieerd';
      } catch {
        copy.textContent = 'Mislukt';
      }
      setTimeout(() => (copy.textContent = 'Kopieer'), 1600);
    });
  });
}

/* ---------- Bottom sheet voor uitleg ---------- */
let lastTrigger: HTMLElement | null = null;

export function openSheet(title: string, html: string, trigger?: HTMLElement) {
  const sheet = document.getElementById('sheet');
  if (!sheet) return;
  sheet.querySelector('.sheet__title')!.textContent = title;
  sheet.querySelector('.sheet__body')!.innerHTML = html;
  sheet.hidden = false;
  requestAnimationFrame(() => sheet.classList.add('is-open'));
  document.querySelectorAll('[aria-expanded="true"].code-marker, [aria-expanded="true"].hotspot').forEach((el) => el.setAttribute('aria-expanded', 'false'));
  if (trigger) {
    trigger.setAttribute('aria-expanded', 'true');
    lastTrigger = trigger;
  }
  (sheet.querySelector('.sheet__close') as HTMLElement).focus({ preventScroll: true });
}

export function closeSheet() {
  const sheet = document.getElementById('sheet');
  if (!sheet || sheet.hidden) return;
  sheet.classList.remove('is-open');
  setTimeout(() => (sheet.hidden = true), 200);
  document.querySelectorAll('.annotated__notes li.is-active').forEach((li) => li.classList.remove('is-active'));
  if (lastTrigger) {
    lastTrigger.setAttribute('aria-expanded', 'false');
    lastTrigger.focus({ preventScroll: true });
    lastTrigger = null;
  }
}

function initSheet() {
  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const marker = t.closest<HTMLElement>('.code-marker');
    if (marker) {
      const box = marker.closest('.annotated');
      const idx = Number(marker.dataset.note);
      const li = box?.querySelectorAll('.annotated__notes li')[idx];
      if (li) {
        box!.querySelectorAll('.annotated__notes li').forEach((x) => x.classList.toggle('is-active', x === li));
        openSheet(`Uitleg ${idx + 1}`, li.innerHTML, marker);
      }
      return;
    }
    const hot = t.closest<HTMLElement>('.hotspot');
    if (hot) {
      const tpl = document.getElementById(hot.dataset.target || '');
      openSheet(hot.dataset.title || 'Uitleg', tpl ? tpl.innerHTML : '', hot);
      return;
    }
    if (t.closest('.sheet__close')) closeSheet();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSheet();
  });
}

/* ---------- Diagrammen op volledig scherm ---------- */
function initFigures() {
  document.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-fullscreen]');
    if (!btn) return;
    const fig = btn.closest('.figure');
    const canvas = fig?.querySelector('.figure__canvas');
    if (!canvas) return;
    const dlg = document.createElement('dialog');
    dlg.className = 'figure-dialog';
    const cap = fig!.querySelector('figcaption')?.textContent ?? 'Diagram';
    dlg.innerHTML = `<div class="figure-dialog__bar"><span></span>
      <button type="button" class="btn btn--ghost" data-z="-1" aria-label="Uitzoomen">−</button>
      <button type="button" class="btn btn--ghost" data-z="1" aria-label="Inzoomen">+</button>
      <button type="button" class="btn" data-close>Sluiten</button></div>
      <div class="figure-dialog__scroll"><div class="figure-dialog__content"></div></div>`;
    dlg.querySelector('.figure-dialog__bar span')!.textContent = cap;
    const content = dlg.querySelector<HTMLElement>('.figure-dialog__content')!;
    content.innerHTML = canvas.innerHTML;
    let zoom = 1;
    const apply = () => (content.style.width = `${zoom * 100}%`);
    // Op een smal scherm start het diagram breder, zodat je kan pannen.
    zoom = window.innerWidth < 600 ? 1.8 : 1;
    apply();
    dlg.addEventListener('click', (ev) => {
      const b = (ev.target as HTMLElement).closest<HTMLElement>('button');
      if (!b) return;
      if (b.dataset.close !== undefined) dlg.close();
      if (b.dataset.z) {
        zoom = Math.min(4, Math.max(1, zoom + Number(b.dataset.z) * 0.5));
        apply();
      }
    });
    dlg.addEventListener('close', () => dlg.remove());
    document.body.appendChild(dlg);
    dlg.showModal();
  });
}

/* ---------- Service worker ---------- */
function initServiceWorker() {
  if (!('serviceWorker' in navigator) || import.meta.env.DEV) return;
  const base = document.documentElement.dataset.base || '/';
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${base}sw.js`, { scope: base }).catch(() => {});
  });
}

applySettings();
initThemeToggle();
enhanceCode();
initSheet();
initFigures();
initServiceWorker();
