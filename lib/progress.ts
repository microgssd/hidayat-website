/** A person's saved worship. Each entry keeps the time it was last changed, so two devices can be joined and the newest change wins. */
export type Entry = { v: number; t: number };
export type Progress = Record<string, Entry>;
// Keys: salah:YYYY-MM-DD:fajr, fast:1447:12, juz:3, tasbih:YYYY-MM-DD, mark:2:255, story:nuh, kid:ab12cd:YYYY-MM-DD (habits as bits), kid:ab12cd:dua0, last (surah * 1000 + ayah)
const KEY = /^(salah:\d{4}-\d\d-\d\d:(fajr|dhuhr|asr|maghrib|isha)|fast:\d{4}:\d{1,2}|juz:\d{1,2}|tasbih:\d{4}-\d\d-\d\d|mark:\d{1,3}:\d{1,3}|story:[a-z0-9-]{1,40}|last|kid:[a-z0-9]{6}:(\d{4}-\d\d-\d\d|dua\d{1,2}))$/;
export function clean(x: unknown): Progress {
  const out: Progress = {}; if (!x || typeof x !== 'object') return out;
  for (const [k, e] of Object.entries(x as Record<string, Entry>).slice(0, 8000)) if (KEY.test(k) && e && Number.isFinite(e.v) && Number.isFinite(e.t)) out[k] = { v: Math.max(0, Math.min(1e7, Math.round(e.v))), t: Math.min(Date.now() + 60000, e.t) };
  return out;
}
export function merge(a: Progress, b: Progress): Progress {
  const out = { ...a }; for (const [k, e] of Object.entries(b)) if (!out[k] || e.t > out[k].t) out[k] = e; return out;
}
export const PRAYERS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as const;
export const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const fullDay = (p: Progress, day: string) => PRAYERS.every((x) => p[`salah:${day}:${x}`]?.v);
/** Days in a row with all five prayers. Today counts once complete, and does not break the run before that. */
export function streak(p: Progress, now = new Date()) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12); let n = 0;
  if (fullDay(p, dayKey(d))) n++;
  for (;;) { d.setDate(d.getDate() - 1); if (!fullDay(p, dayKey(d))) return n; n++; }
}

/** Settings that follow a person between the website and the app: city, method, Asr, moon sighting and reciter. */
export type Shared = { v: { prayer?: unknown; adj?: number; reciter?: string }; t: number };
export function cleanShared(x: unknown): Shared | null {
  const s = x as Shared; if (!s || typeof s !== 'object' || !Number.isFinite(s.t) || !s.v || typeof s.v !== 'object') return null; const v: Shared['v'] = {};
  const p = s.v.prayer as { place?: { name?: string; lat?: number; lng?: number; tz?: string; method?: string }; method?: string; asr?: string } | undefined, l = p?.place;
  if (l && Math.abs(Number(l.lat)) <= 90 && Math.abs(Number(l.lng)) <= 180 && typeof l.tz === 'string' && l.tz.length < 60 && /^[A-Za-z]{3,30}$/.test(String(p!.method))) v.prayer = { place: { name: String(l.name ?? '').slice(0, 60), lat: +l.lat!, lng: +l.lng!, tz: l.tz, method: String(l.method ?? p!.method).slice(0, 30) }, method: p!.method, asr: p!.asr === 'hanafi' ? 'hanafi' : 'standard' };
  if (Number.isFinite(s.v.adj) && Math.abs(s.v.adj!) <= 2) v.adj = Math.round(s.v.adj!); if (typeof s.v.reciter === 'string' && /^[\w-]{3,60}$/.test(s.v.reciter)) v.reciter = s.v.reciter;
  return { v, t: Math.min(Date.now() + 60000, s.t) };
}
export const newer = (a: Shared | null, b: Shared | null) => (!a ? b : !b ? a : b.t > a.t ? b : a);

/** Children in the kids corner, by a random id. Only what a parent typed: a nickname, an age group, the chosen habits and a reward. Each child keeps its own time, so two devices can be joined. */
export type Kid = { t: number; name: string; age: 'a' | 'b' | 'c'; habits: number[]; reward: string; every: number; gone?: boolean };
export type Kids = Record<string, Kid>;
export const KIDS_MAX = 8, HABIT_COUNT = 12;
export function cleanKids(x: unknown): Kids {
  const out: Kids = {}; if (!x || typeof x !== 'object') return out;
  for (const [id, k] of Object.entries(x as Record<string, Kid>).slice(0, 60)) {
    if (!/^[a-z0-9]{6}$/.test(id) || !k || !Number.isFinite(k.t)) continue; const t = Math.min(Date.now() + 60000, k.t);
    if (k.gone) { out[id] = { t, name: '', age: 'a', habits: [], reward: '', every: 20, gone: true }; continue; }
    const name = String(k.name ?? '').trim().slice(0, 24); if (!name) continue;
    out[id] = { t, name, age: k.age === 'b' || k.age === 'c' ? k.age : 'a', habits: [...new Set((Array.isArray(k.habits) ? k.habits : []).filter((h) => Number.isInteger(h) && h >= 0 && h < HABIT_COUNT))].sort((a, b) => a - b), reward: String(k.reward ?? '').trim().slice(0, 80), every: Math.max(5, Math.min(200, Math.round(Number(k.every)) || 20)) };
  }
  return out;
}
export const mergeKids = (a: Kids, b: Kids): Kids => { const out = { ...a }; for (const [id, k] of Object.entries(b)) if (!out[id] || k.t > out[id].t) out[id] = k; return out; };
/** All days of one child: how often each habit was done, and the total. */
export function deeds(p: Progress, id: string) {
  const each = Array(HABIT_COUNT).fill(0) as number[]; let total = 0;
  for (const [k, e] of Object.entries(p)) if (k.startsWith(`kid:${id}:2`)) for (let i = 0; i < HABIT_COUNT; i++) if (e.v & (1 << i)) { each[i]++; total++; }
  return { each, total };
}
