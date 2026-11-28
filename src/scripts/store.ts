// Lokale opslag van voortgang, notities en instellingen.
// Alles zit onder één sleutel in localStorage. Als localStorage niet
// beschikbaar is (privévenster, geblokkeerd), werkt de app verder in het geheugen.

export type Theme = 'auto' | 'light' | 'dark';
export type FontSize = 's' | 'm' | 'l';

export interface Todo { id: string; chapter: string; text: string; done: boolean; added: string }
export interface QuizResult { score: number; total: number; at: string }
export interface Note { text: string; updated: string }

export interface State {
  version: 1;
  completed: Record<string, string>;
  lastRead: { id: string; at: string } | null;
  streak: { count: number; last: string | null; best: number };
  quiz: Record<string, QuizResult>;
  bookmarks: string[];
  notes: Record<string, Note>;
  todos: Todo[];
  settings: { theme: Theme; font: FontSize; lineNumbers: boolean };
}

const KEY = 'ala:v1';

const empty = (): State => ({
  version: 1,
  completed: {},
  lastRead: null,
  streak: { count: 0, last: null, best: 0 },
  quiz: {},
  bookmarks: [],
  notes: {},
  todos: [],
  settings: { theme: 'auto', font: 'm', lineNumbers: false },
});

let memory: State | null = null;

function normalize(raw: unknown): State {
  const base = empty();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<State>;
  return {
    ...base,
    ...r,
    version: 1,
    streak: { ...base.streak, ...(r.streak ?? {}) },
    settings: { ...base.settings, ...(r.settings ?? {}) },
    completed: r.completed ?? {},
    quiz: r.quiz ?? {},
    notes: r.notes ?? {},
    bookmarks: Array.isArray(r.bookmarks) ? r.bookmarks : [],
    todos: Array.isArray(r.todos) ? r.todos : [],
  };
}

export function load(): State {
  if (memory) return memory;
  try {
    const txt = localStorage.getItem(KEY);
    memory = normalize(txt ? JSON.parse(txt) : null);
  } catch {
    memory = empty();
  }
  return memory;
}

export function save(state: State) {
  memory = state;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* geen opslag beschikbaar: we houden het in het geheugen */
  }
  try {
    document.dispatchEvent(new CustomEvent('ala:change'));
  } catch {
    /* */
  }
}

export function update(fn: (s: State) => void) {
  const s = load();
  fn(s);
  save(s);
  return s;
}

export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const dayDiff = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);

/** Registreer leeractiviteit vandaag (voor de streak-teller). */
export function touchStreak(s: State) {
  const t = today();
  if (s.streak.last === t) return;
  s.streak.count = s.streak.last && dayDiff(s.streak.last, t) === 1 ? s.streak.count + 1 : 1;
  s.streak.last = t;
  s.streak.best = Math.max(s.streak.best, s.streak.count);
}

/** Streak die vandaag nog geldt (gisteren of vandaag actief). */
export function currentStreak(s: State) {
  if (!s.streak.last) return 0;
  return dayDiff(s.streak.last, today()) <= 1 ? s.streak.count : 0;
}

export function exportJson(): string {
  return JSON.stringify({ app: 'AL Academy', exported: new Date().toISOString(), data: load() }, null, 2);
}

export function importJson(text: string) {
  const parsed = JSON.parse(text);
  const data = parsed?.data ?? parsed;
  if (!data || typeof data !== 'object' || !('completed' in data)) throw new Error('Dit is geen AL Academy-export.');
  save(normalize(data));
}

export function resetAll() {
  save(empty());
}

export function download(filename: string, content: string, type = 'application/json') {
  const blob = new Blob([content], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
}

export function toast(msg: string) {
  let el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-show');
  clearTimeout((el as any)._t);
  (el as any)._t = setTimeout(() => el!.classList.remove('is-show'), 2200);
}
