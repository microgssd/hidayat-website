'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { makeT, num, type Lang, type UIKey } from '@/lib/i18n';
import { clean, merge, type Progress } from '@/lib/progress';
import { defaultPrefs, SOUTH_ASIA, CITIES, METHODS, type Prefs } from '@/lib/prayer';
export type Me = { name: string; email: string; admin: boolean; member: boolean; lifetime: boolean; memberUntil: number | null; books: string[]; devices: number; deviceLimit: number };
export const RECITERS = [
  { id: 'Alafasy_128kbps', name: 'Mishary Alafasy', ar: 'مشاري العفاسي' }, { id: 'Husary_128kbps', name: 'Mahmoud Khalil al-Husary', ar: 'محمود خليل الحصري' },
  { id: 'Abdul_Basit_Murattal_192kbps', name: 'Abdul Basit (Murattal)', ar: 'عبد الباسط عبد الصمد' }, { id: 'Minshawy_Murattal_128kbps', name: 'al-Minshawi (Murattal)', ar: 'محمد صديق المنشاوي' }, { id: 'Abdurrahmaan_As-Sudais_192kbps', name: 'Abdurrahman as-Sudais', ar: 'عبد الرحمن السديس' },
];
type Track = { s: number; a: number; end: number; title: string };
type Ctx = {
  lang: Lang; t: ReturnType<typeof makeT>; n: (x: number | string) => string; ready: boolean;
  me: Me | null | undefined; setMe: (m: Me | null) => void; refreshMe: () => Promise<void>;
  progress: Progress; put: (k: string, v: number) => void; signOut: () => Promise<void>;
  prefs: Prefs; setPrefs: (p: Prefs) => void; adj: number; setAdj: (n: number) => void;
  track: Track | null; playing: boolean; audioError: boolean; play: (t: Track) => void; toggle: () => void; stop: () => void; skip: (d: number) => void; reciter: string; setReciter: (r: string) => void;
  say: (m: string) => void;
};
const C = createContext<Ctx>(null as unknown as Ctx);
export const useApp = () => useContext(C);
export const ls = { get(k: string) { try { return localStorage.getItem(`hidayat:${k}`); } catch { return null; } }, set(k: string, v: string) { try { localStorage.setItem(`hidayat:${k}`, v); } catch {} }, del(k: string) { try { localStorage.removeItem(`hidayat:${k}`); } catch {} } };
const json = <T,>(k: string): T | null => { try { return JSON.parse(ls.get(k) ?? 'null'); } catch { return null; } };
export async function api<T>(path: string, body?: unknown, method = body === undefined ? 'GET' : 'POST'): Promise<T & { error?: UIKey }> {
  try { const r = await fetch(`/api/${path}`, { method, headers: body === undefined ? {} : { 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) }); const j = await r.json(); return r.ok ? j : { ...j, error: j.error ?? 'e_generic' }; }
  catch { return { error: 'e_generic' } as T & { error: UIKey }; }
}
const url = (r: string, s: number, a: number) => `https://everyayah.com/data/${r}/${String(s).padStart(3, '0')}${String(a).padStart(3, '0')}.mp3`;
const TZ = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
const validPrefs = (p: Prefs | null): p is Prefs => !!p?.place && Number.isFinite(p.place.lat) && Number.isFinite(p.place.lng) && p.method in METHODS;

export default function App({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = useMemo(() => makeT(lang), [lang]); const n = useCallback((x: number | string) => num(x, lang), [lang]);
  const [ready, setReady] = useState(false), [me, setMe] = useState<Me | null>();
  const [progress, setProgress] = useState<Progress>({}); const prog = useRef<Progress>({}); const meRef = useRef(me); meRef.current = me;
  const [prefs, setP] = useState<Prefs>(() => ({ place: CITIES[0], method: 'Karachi', asr: 'hanafi' })), [adj, setA] = useState(0);
  const [toast, setToast] = useState(''); const toastT = useRef<ReturnType<typeof setTimeout>>(undefined);
  const say = useCallback((m: string) => { setToast(m); clearTimeout(toastT.current); toastT.current = setTimeout(() => setToast(''), 3500); }, []);
  const keep = useCallback((p: Progress) => { prog.current = p; setProgress(p); ls.set('progress', JSON.stringify(p)); }, []);
  const syncT = useRef<ReturnType<typeof setTimeout>>(undefined);
  const sync = useCallback(async () => { const r = await api<{ progress: Progress }>('progress', prog.current, 'PUT'); if (!r.error) keep(merge(prog.current, clean(r.progress))); }, [keep]);
  const put = useCallback((k: string, v: number) => { keep({ ...prog.current, [k]: { v, t: Date.now() } }); if (meRef.current) { clearTimeout(syncT.current); syncT.current = setTimeout(sync, 1200); } }, [keep, sync]);
  const refreshMe = useCallback(async () => { const r = await api<{ user: Me | null }>('auth/me'); setMe(r.error ? null : r.user); }, []);
  const signOut = useCallback(async () => { clearTimeout(syncT.current); await sync(); await api('auth/logout', {}); ls.del('progress'); keep({}); setMe(null); }, [keep, sync]);
  useEffect(() => {
    keep(clean(json('progress'))); const tz = TZ(); const saved = json<Prefs>('prayer'); setP(validPrefs(saved) ? saved : defaultPrefs(tz));
    const a = ls.get('hijri'); setA(a !== null && Math.abs(+a) <= 2 ? +a : SOUTH_ASIA.includes(tz) ? -1 : 0); setR((r) => RECITERS.find((x) => x.id === ls.get('reciter'))?.id ?? r); setReady(true); document.documentElement.dataset.ready = '1'; refreshMe();
  }, [keep, refreshMe]);
  const who = me?.email; useEffect(() => { if (who) sync(); }, [who, sync]);

  const [track, setTrack] = useState<Track | null>(null), [playing, setPlaying] = useState(false), [audioError, setErr] = useState(false), [reciter, setR] = useState(RECITERS[0].id);
  const au = useRef<HTMLAudioElement | null>(null); const tr = useRef(track); tr.current = track; const rc = useRef(reciter); rc.current = reciter;
  const start = useCallback((x: Track) => {
    const el = (au.current ??= new Audio()); tr.current = x; setTrack(x); setErr(false); el.src = url(rc.current, x.s, x.a);
    el.onended = () => { const c = tr.current!; if (c.a < c.end) start({ ...c, a: c.a + 1 }); else setPlaying(false); };
    el.onerror = () => { if (el.getAttribute('src')) { setPlaying(false); setErr(true); } }; el.onplay = () => setPlaying(true); el.onpause = () => { if (!el.ended) setPlaying(false); };
    el.play().catch((e: Error) => { if (e.name !== 'AbortError') { setPlaying(false); if (e.name !== 'NotAllowedError') setErr(true); } });
  }, []);
  const toggle = useCallback(() => { const el = au.current; if (!el || !tr.current) return; if (el.paused) { if (el.error || el.ended) start(tr.current); else el.play().catch(() => {}); } else el.pause(); }, [start]);
  const stop = useCallback(() => { const el = au.current; if (el) { el.pause(); el.removeAttribute('src'); } setTrack(null); setPlaying(false); setErr(false); }, []);
  const skip = useCallback((d: number) => { const c = tr.current; if (c && c.a + d >= 1 && c.a + d <= c.end) start({ ...c, a: c.a + d }); }, [start]);
  const setReciter = useCallback((r: string) => { setR(r); rc.current = r; ls.set('reciter', r); if (tr.current) start(tr.current); }, [start]);
  useEffect(() => () => { au.current?.pause(); }, []);

  const v: Ctx = { lang, t, n, ready, me, setMe, refreshMe, progress, put, signOut, prefs, setPrefs: (p) => { setP(p); ls.set('prayer', JSON.stringify(p)); }, adj, setAdj: (x) => { setA(x); ls.set('hijri', String(x)); }, track, playing, audioError, play: start, toggle, stop, skip, reciter, setReciter, say };
  return <C.Provider value={v}>{children}<div className="toast" role="status" data-on={!!toast}>{toast}</div></C.Provider>;
}
/** Current time, refreshed each second, and null until the page is running in the browser. */
export function useNow(ms = 1000) { const [d, set] = useState<Date | null>(null); useEffect(() => { set(new Date()); const i = setInterval(() => set(new Date()), ms); return () => clearInterval(i); }, [ms]); return d; }
