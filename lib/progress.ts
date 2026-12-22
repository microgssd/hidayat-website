/** A person's saved worship. Each entry keeps the time it was last changed, so two devices can be joined and the newest change wins. */
export type Entry = { v: number; t: number };
export type Progress = Record<string, Entry>;
// Keys: salah:YYYY-MM-DD:fajr, fast:1447:12, juz:3, tasbih:YYYY-MM-DD, mark:2:255, last (surah * 1000 + ayah)
const KEY = /^(salah:\d{4}-\d\d-\d\d:(fajr|dhuhr|asr|maghrib|isha)|fast:\d{4}:\d{1,2}|juz:\d{1,2}|tasbih:\d{4}-\d\d-\d\d|mark:\d{1,3}:\d{1,3}|last)$/;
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
