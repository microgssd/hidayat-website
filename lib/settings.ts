import 'server-only';
import { store, storeReady, ApiError } from './store';
import { BOOKS } from '../content/books';
import type { T6 } from './i18n';
/** Everything the admin can change without touching code. The website and the app read the same record. */
export type Notice = { id: string; on: boolean; text: T6; link?: string };
export type Settings = { android: string; ios: string; monthly: number; lifetime: number; books: Record<string, number>; hiddenBooks: string[]; hiddenStories: string[]; notice: Notice | null; appVersion: string; giftsAbroad: boolean };
export const DEFAULTS: Settings = { android: '', ios: '', monthly: 199, lifetime: 1499, books: Object.fromEntries(BOOKS.map((b) => [b.slug, b.price])), hiddenBooks: [], hiddenStories: [], notice: null, appVersion: '1.0.0', giftsAbroad: true };
export async function getSettings(): Promise<Settings> {
  let s: Partial<Settings> | null = null;
  if (storeReady()) try { s = await store().get<Partial<Settings>>('settings', 'site'); } catch (e) { console.error('Settings could not be read, using the defaults.', (e as Error).message); }
  return { ...DEFAULTS, ...s, books: { ...DEFAULTS.books, ...s?.books } };
}
const url = (x: unknown) => { const s = String(x ?? '').trim(); if (s && !/^https:\/\/[^\s"'<>]{4,400}$/.test(s)) throw new ApiError('e_generic'); return s; };
const rupees = (x: unknown) => { const n = Math.round(Number(x)); if (!(n >= 1 && n <= 100000)) throw new ApiError('e_generic'); return n; };
const list = (x: unknown) => (Array.isArray(x) ? [...new Set(x.map(String).filter((s) => /^[a-z0-9-]{1,40}$/.test(s)))] : []);
export async function saveSettings(x: Record<string, unknown>) {
  const p: Partial<Settings> = {};
  for (const k of ['android', 'ios'] as const) if (k in x) p[k] = url(x[k]);
  for (const k of ['monthly', 'lifetime'] as const) if (k in x) p[k] = rupees(x[k]);
  if (x.books && typeof x.books === 'object') p.books = Object.fromEntries(Object.entries(x.books).filter(([k]) => BOOKS.some((b) => b.slug === k)).map(([k, v]) => [k, rupees(v)]));
  if ('hiddenBooks' in x) p.hiddenBooks = list(x.hiddenBooks); if ('hiddenStories' in x) p.hiddenStories = list(x.hiddenStories);
  if ('giftsAbroad' in x) p.giftsAbroad = x.giftsAbroad === true;
  if ('appVersion' in x) { if (!/^\d{1,3}(\.\d{1,3}){0,2}$/.test(String(x.appVersion))) throw new ApiError('e_generic'); p.appVersion = String(x.appVersion); }
  if ('notice' in x) {
    const n = x.notice as Notice | null; const t = Array.isArray(n?.text) ? n!.text.map((s) => String(s ?? '').trim().slice(0, 400)) : [];
    if (!n || !t[0]) p.notice = null; else p.notice = { id: String(Date.now()), on: !!n.on, text: [0, 1, 2, 3, 4, 5].map((i) => t[i] || t[0]) as T6, ...(n.link ? { link: url(n.link) } : {}) };
  }
  await store().update<Partial<Settings>>('settings', 'site', (d) => ({ ...d, ...p, ...(p.books ? { books: { ...d?.books, ...p.books } } : {}) })); return getSettings();
}
