'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useApp, useNow, RECITERS } from './App';
import Icon from './Icon';
import Girih from './Girih';
import Glyph, { Medal } from './Glyph'; import Scene from './Scene'; import { Tile } from './Ui'; import { clock } from './Sky';
import { DESC, X } from '@/content/extra'; import { ADAB_TITLE } from '@/content/adab'; import { HIJRI_MONTHS } from '@/content/days'; import { dayIn, skyNow } from '@/lib/prayer'; import { toHijri } from '@/lib/hijri'; import { S2 } from '@/content/strings2'; import { AI_ON } from '@/lib/site';
import { LANGS, LANG_NAME, localeOf, pick, type Lang, type UIKey } from '@/lib/i18n';
type Item = [UIKey, string, string, number];
const GROUPS: { g: UIKey; icon: string; scene: string; to: [UIKey, string]; items: Item[] }[] = [
  { g: 'gRead', icon: 'quran', scene: 'quran', to: ['startQuran', 'quran/1'], items: [['quran', 'quran', 'quran', 0], ['hadith', 'hadith', 'hadith', 1], ['stories', 'stories', 'stories', 2], ['seerah', 'seerah', 'seerah', 3], ['names', 'names', 'names', 4]] },
  { g: 'gWorship', icon: 'salah', scene: 'namaz', to: ['namaz', 'namaz'], items: [['namaz', 'namaz', 'salah', 4], ['guides', 'guides', 'guides', 1], ['duas', 'duas', 'duas', 0], ['tasbih', 'tasbih', 'tasbih', 2], ['journey', 'journey', 'journey', 3]] },
  { g: 'gLiving', icon: 'morning', scene: 'way-door', to: ['habits', 'habits'], items: [['habits', 'habits', 'morning', 0], ['occasions', 'occasions', 'ramadan', 3], ['rituals', 'rituals', 'family', 2], ['kids', 'kids', 'flowers', 1]] },
  { g: 'gDays', icon: 'prayer', scene: 'prayer', to: ['prayer', 'prayer'], items: [['prayer', 'prayer', 'prayer', 0], ['calendar', 'calendar', 'calendar', 4]] },
  { g: 'gLife', icon: 'mosque', scene: 'zakat', to: ['zakat', 'zakat'], items: [['zakat', 'zakat', 'zakat', 1], ['quiz', 'quiz', 'quiz', 2], ['shop', 'shop', 'shop', 0], ['membership', 'membership', 'membership', 4], ['support', 'support', 'support', 2], ['getApp', 'app', 'phone', 0]] },
];
export function Mark({ size = 34 }: { size?: number }) {
  return <img src="/icon.svg" width={size} height={size} alt="" className="mark" />;
}
function useSwitch() {
  const p = usePathname(); return (l: Lang) => { document.cookie = `lang=${l};path=/;max-age=31536000;samesite=lax`; window.location.href = `/${l}/${p.split('/').slice(2).join('/')}${window.location.search}`; };
}
/** Hijri date and the next prayer, on every page. */
function Strip() {
  const { t, n, lang, prefs, ready, adj } = useApp(); const now = useNow(); if (!ready || !now) return <div className="strip" />;
  const live = skyNow(prefs, now), h = toHijri(dayIn(prefs.place.tz, now), adj), m = Math.max(0, Math.ceil((+live.next.at - +now) / 60000));
  return <div className="strip"><div><Link href={`/${lang}/calendar`}><Glyph n="calendar" size={18} />{n(h.d)} {pick(HIJRI_MONTHS[h.m - 1], lang)} {n(h.y)}</Link><Link href={`/${lang}/prayer`}><Glyph n="prayer" size={18} /><span>{t(live.next.name)} <b>{clock(live.next.at, prefs.place.tz, localeOf(lang))}</b></span><span className="strip-l" dir="ltr">({n(Math.floor(m / 60))}:{n(String(m % 60).padStart(2, '0'))})</span></Link></div></div>;
}
export function Header() {
  const { t, lang, me } = useApp(); const path = usePathname(); const go = useSwitch(); const [open, setOpen] = useState(false); const dlg = useRef<HTMLDialogElement>(null); const nav = useRef<HTMLElement>(null);
  useEffect(() => { setOpen(false); nav.current?.querySelectorAll('details').forEach((d) => (d.open = false)); }, [path]);
  useEffect(() => { const d = dlg.current!; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);
  useEffect(() => {
    const out = (e: Event) => nav.current?.querySelectorAll('details[open]').forEach((d) => { if (!d.contains(e.target as Node)) (d as HTMLDetailsElement).open = false; });
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') nav.current?.querySelectorAll('details').forEach((d) => (d.open = false)); }; const menu = () => setOpen(true);
    document.addEventListener('pointerdown', out); document.addEventListener('keydown', esc); addEventListener('hidayat:menu', menu); return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', esc); removeEventListener('hidayat:menu', menu); };
  }, []);
  const theme = () => { const r = document.documentElement; const next = r.dataset.theme === 'dark' ? 'light' : 'dark'; r.dataset.theme = next; try { localStorage.setItem('hidayat:theme', next); } catch {} };
  const at = (h: string) => path === `/${lang}/${h}` || path.startsWith(`/${lang}/${h}/`);
  const tile = ([k, h, i, c]: Item) => <Tile key={h} href={`/${lang}/${h}`} icon={i} tone={c} name={t(k)} text={k in DESC ? pick(DESC[k as keyof typeof DESC], lang) : undefined} cur={at(h)} />;
  const home = path === `/${lang}`; const exit = !home && <Link href={`/${lang}`} className="exit" title={pick(S2.exitHome, lang)}><Glyph n="exit" size={20} />{t('exit')}</Link>;
  const langs = <label className="lang"><Icon n="globe" size={18} /><span className="vh">{t('language')}</span><select value={lang} onChange={(e) => go(e.target.value as Lang)}>{LANGS.map((l) => <option key={l} value={l}>{LANG_NAME[l]}</option>)}</select></label>;
  return <header className="top">
    <a href="#main" className="skip">{t('skip')}</a><Strip />
    <div className="bar">
      <Link href={`/${lang}`} className="brand"><Mark size={42} /><span>{t('brand')}</span></Link>
      <nav ref={nav} className="wide" aria-label={t('menu')}>
        {GROUPS.map((g) => <details key={g.g} name="top"><summary data-on={g.items.some((i) => at(i[1])) || undefined}><Glyph n={g.icon} size={22} />{t(g.g)}<svg width="10" height="7" viewBox="0 0 10 7" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.700" /></svg></summary><div className="mega"><div className="mega-g">{g.items.map(tile)}</div><Link href={`/${lang}/${g.to[1]}`} className="mega-p"><Scene n={g.scene} /><b>{t(g.to[0])}</b></Link></div></details>)}
        {AI_ON && <Link href={`/${lang}/ask`} className="solo">{t('ask')}</Link>}
      </nav>
      <div className="tools">
        {me?.admin && <Link href={`/${lang}/admin`} className="adm-l">{t('admin')}</Link>}<Link href={`/${lang}/search`} className="ib" aria-label={t('search')}><Icon n="search" /></Link><button className="ib" onClick={theme} aria-label={t('night')}><Icon n="sun" /></button><span className="bar-x">{langs}{exit}</span>
        <Link href={`/${lang}/account`} className="ib acc" aria-label={t('account')} data-in={!!me || undefined}><Glyph n="key" size={22} /></Link><button className="ib burger" onClick={() => setOpen(true)} aria-label={t('menu')}><Glyph n="menu" size={24} /></button>
      </div>
    </div>
    <div className="pbar">{home ? <span>{t('language')}</span> : exit}{langs}</div>
    <dialog ref={dlg} className="sheet" onClose={() => setOpen(false)} onClick={(e) => { if (e.target === dlg.current) setOpen(false); }}>
      <div className="sheet-in"><div className="sheet-top"><span className="brand"><Mark size={42} /><span>{t('brand')}</span></span><button className="ib" onClick={() => setOpen(false)} aria-label={t('close')}><Icon n="close" /></button></div>
        {GROUPS.map((g) => <section key={g.g}><h2>{t(g.g)}</h2><div className="sheet-g">{g.items.map(([k, h, i, c]) => <Link key={h} href={`/${lang}/${h}`} className="st" aria-current={at(h) ? 'page' : undefined}><Medal n={i} size={54} tone={c} /><span>{t(k)}</span></Link>)}</div></section>)}
        <section><Tile href={`/${lang}/account`} icon="key" tone={0} name={t(me ? 'account' : 'signIn')} text={me?.email} cur={at('account')} />{me?.admin && <Tile href={`/${lang}/admin`} icon="zakat" tone={4} name={t('admin')} cur={at('admin')} />}</section></div>
    </dialog>
  </header>;
}
export function BottomBar() {
  const { t, lang } = useApp(); const path = usePathname();
  const I: [string, string, string][] = [['', 'home', t('home')], ['prayer', 'prayer', t('tabPrayer')], ['quran', 'quran', t('quran')], ['duas', 'duas', t('duas')]];
  return <nav className="bottom" aria-label={t('brand')}>{I.map(([h, i, l]) => { const on = h ? path.startsWith(`/${lang}/${h}`) : path === `/${lang}`; return <Link key={h} href={`/${lang}${h && '/' + h}`} className={i === 'quran' ? 'mid' : undefined} aria-current={on ? 'page' : undefined}><span className="bi"><Glyph n={i} size={i === 'quran' ? 28 : 25} /></span><span>{l}</span></Link>; })}<button onClick={() => dispatchEvent(new Event('hidayat:menu'))}><span className="bi"><Glyph n="menu" size={25} /></span><span>{t('menu')}</span></button></nav>;
}
export function Player() {
  const { t, n, lang, track, playing, audioError, toggle, stop, skip, reciter, setReciter } = useApp(); if (!track) return null;
  return <aside className="player" aria-label={t('play')}>
    <button className="pp" onClick={toggle} aria-label={t(playing ? 'pause' : 'play')}><Icon n={playing ? 'pause' : 'play'} size={24} /></button>
    <div className="pl-t"><Link href={`/${lang}/quran/${track.s}#a${track.a}`}>{track.title}</Link><span>{audioError ? t('audioErr') : `${t('ayah')} ${n(track.a)} / ${n(track.end)}`}</span></div>
    <button className="ib rev" onClick={() => skip(-1)} aria-label={t('prev')} disabled={track.a <= 1}><Icon n="next" /></button><button className="ib" onClick={() => skip(1)} aria-label={t('next')} disabled={track.a >= track.end}><Icon n="next" /></button>
    <select aria-label={t('reciter')} value={reciter} onChange={(e) => setReciter(e.target.value)}>{RECITERS.map((r) => <option key={r.id} value={r.id}>{lang === 'ar' || lang === 'ur' ? r.ar : r.name}</option>)}</select>
    <button className="ib" onClick={stop} aria-label={t('close')}><Icon n="close" /></button>
  </aside>;
}
export function Footer() {
  const { t, lang, me } = useApp();
  return <footer className="foot"><svg className="sky-l" viewBox="0 0 1200 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 120V96h60V74c0-18 16-20 26-34 10 14 26 16 26 34v22h70V44l-5-4v-8h5l7-24 7 24h5v8l-5 4v52h40V82h30c0-34 38-38 56-68 18 30 56 34 56 68h30v14h40V44l-5-4v-8h5l7-24 7 24h5v8l-5 4v52h90V80c0-14 12-15 20-26 8 11 20 12 20 26v16h110V78c0-26 28-29 42-52 14 23 42 26 42 52v18h60V56l-4-3v-7h4l6-20 6 20h4v7l-4 3v40h80V82c0-15 14-17 22-29 8 12 22 14 22 29v14H1200V120z" /></svg>
    <div className="foot-b"><Girih angle={60} size={84} className="foot-g" /><div className="foot-in">
      <div className="foot-a"><span className="brand"><Mark size={52} /><span>{t('brand')}</span></span><p>{t('memFree')}</p><p className="foot-n"><Glyph n="noimage" size={24} /><span>{pick(X.noFigures, lang)} <Link href={`/${lang}/privacy#adab`}>{pick(ADAB_TITLE, lang)}</Link></span></p></div>
      <nav aria-label={t('menu')}>{GROUPS.map((g) => <div key={g.g}><h2>{t(g.g)}</h2>{g.items.map(([k, h]) => <Link key={h} href={`/${lang}/${h}`}>{t(k)}</Link>)}</div>)}</nav>
      <div className="foot-e">{(['sources', 'privacy', 'account'] as const).map((k) => <Link key={k} href={`/${lang}/${k}`}>{t(k)}</Link>)}{me?.admin && <Link href={`/${lang}/admin`}>{t('admin')}</Link>}</div>
    </div></div></footer>;
}
