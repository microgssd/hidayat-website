'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useApp, RECITERS } from './App';
import Icon from './Icon';
import Girih from './Girih';
import { LANGS, LANG_NAME, type Lang, type UIKey } from '@/lib/i18n';
const GROUPS: { g: UIKey; items: [UIKey, string][] }[] = [
  { g: 'gRead', items: [['quran', 'quran'], ['hadith', 'hadith'], ['stories', 'stories'], ['seerah', 'seerah'], ['names', 'names']] },
  { g: 'gWorship', items: [['guides', 'guides'], ['duas', 'duas'], ['tasbih', 'tasbih'], ['journey', 'journey']] },
  { g: 'gDays', items: [['prayer', 'prayer'], ['calendar', 'calendar']] },
  { g: 'gLife', items: [['zakat', 'zakat'], ['quiz', 'quiz'], ['shop', 'shop'], ['membership', 'membership'], ['support', 'support']] },
];
export function Mark({ size = 34 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="mark"><path d="M24 1 31 7.700 40.300 7.700 40.300 17 47 24 40.300 31 40.300 40.300 31 40.300 24 47 17 40.300 7.700 40.300 7.700 31 1 24 7.700 17 7.700 7.700 17 7.700z" className="mk-a" /><path d="M15 36V25c0-6 5-8 9-13 4 5 9 7 9 13v11z" className="mk-b" /><path d="m24 21 1.600 3.400L29 26l-3.400 1.600L24 31l-1.600-3.400L19 26l3.400-1.600z" className="mk-c" /></svg>;
}
function useSwitch() {
  const p = usePathname(); return (l: Lang) => { document.cookie = `lang=${l};path=/;max-age=31536000;samesite=lax`; window.location.href = `/${l}/${p.split('/').slice(2).join('/')}${window.location.search}`; };
}
export function Header() {
  const { t, lang, me } = useApp(); const path = usePathname(); const go = useSwitch(); const [open, setOpen] = useState(false); const dlg = useRef<HTMLDialogElement>(null); const nav = useRef<HTMLElement>(null);
  useEffect(() => { setOpen(false); nav.current?.querySelectorAll('details').forEach((d) => (d.open = false)); }, [path]);
  useEffect(() => { const d = dlg.current!; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);
  useEffect(() => {
    const out = (e: Event) => nav.current?.querySelectorAll('details[open]').forEach((d) => { if (!d.contains(e.target as Node)) (d as HTMLDetailsElement).open = false; });
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') nav.current?.querySelectorAll('details').forEach((d) => (d.open = false)); };
    document.addEventListener('pointerdown', out); document.addEventListener('keydown', esc); return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', esc); };
  }, []);
  const theme = () => { const r = document.documentElement; const next = r.dataset.theme === 'dark' ? 'light' : 'dark'; r.dataset.theme = next; try { localStorage.setItem('hidayat:theme', next); } catch {} };
  const at = (h: string) => path.startsWith(`/${lang}/${h}`);
  const link = ([k, h]: [UIKey, string]) => <Link key={h} href={`/${lang}/${h}`} aria-current={at(h) ? 'page' : undefined}>{t(k)}</Link>;
  return <header className="top">
    <a href="#main" className="skip">{t('skip')}</a>
    <div className="bar">
      <Link href={`/${lang}`} className="brand"><Mark /><span>{t('brand')}</span></Link>
      <nav ref={nav} className="wide" aria-label={t('menu')}>
        {GROUPS.map((g) => <details key={g.g} name="top"><summary data-on={g.items.some((i) => at(i[1])) || undefined}>{t(g.g)}</summary><div className="drop">{g.items.map(link)}</div></details>)}
        <Link href={`/${lang}/ask`} className="solo" aria-current={at('ask') ? 'page' : undefined}>{t('ask')}</Link>
      </nav>
      <div className="tools">
        <Link href={`/${lang}/search`} className="ib" aria-label={t('search')}><Icon n="search" /></Link>
        <button className="ib" onClick={theme} aria-label={t('night')}><Icon n="sun" /></button>
        <label className="lang"><Icon n="globe" size={18} /><span className="vh">{t('language')}</span><select value={lang} onChange={(e) => go(e.target.value as Lang)}>{LANGS.map((l) => <option key={l} value={l}>{LANG_NAME[l]}</option>)}</select></label>
        <Link href={`/${lang}/account`} className="ib acc" aria-label={t('account')} data-in={!!me || undefined}><Icon n="user" /></Link>
        <button className="ib burger" onClick={() => setOpen(true)} aria-label={t('menu')}><Icon n="menu" /></button>
      </div>
    </div>
    <dialog ref={dlg} className="sheet" onClose={() => setOpen(false)} onClick={(e) => { if (e.target === dlg.current) setOpen(false); }}>
      <div className="sheet-in"><div className="sheet-top"><span className="brand"><Mark /><span>{t('brand')}</span></span><button className="ib" onClick={() => setOpen(false)} aria-label={t('close')}><Icon n="close" /></button></div>
        {GROUPS.map((g) => <section key={g.g}><h2>{t(g.g)}</h2><div>{g.items.map(link)}</div></section>)}
        <section><div>{link(['ask', 'ask'])}{link(['account', 'account'])}</div></section></div>
    </dialog>
  </header>;
}
export function BottomBar() {
  const { t, lang } = useApp(); const path = usePathname();
  const I: [string, string, string][] = [['', 'home', t('home')], ['quran', 'quran', t('quran')], ['prayer', 'clock', t('tabPrayer')], ['duas', 'dua', t('duas')], ['ask', 'ask', t('tabAsk')]];
  return <nav className="bottom" aria-label={t('brand')}>{I.map(([h, i, l]) => { const on = h ? path.startsWith(`/${lang}/${h}`) : path === `/${lang}`; return <Link key={h} href={`/${lang}${h && '/' + h}`} aria-current={on ? 'page' : undefined}><Icon n={i} size={22} /><span>{l}</span></Link>; })}</nav>;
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
  return <footer className="foot"><Girih angle={60} size={72} className="foot-g" /><div className="foot-in">
    <div><span className="brand"><Mark size={42} /><span>{t('brand')}</span></span><p>{t('memFree')}</p></div>
    <nav aria-label={t('sources')}>{(['membership', 'support', 'sources', 'privacy'] as const).map((k) => <Link key={k} href={`/${lang}/${k}`}>{t(k)}</Link>)}{me?.admin && <Link href={`/${lang}/admin`}>{t('admin')}</Link>}</nav>
  </div></footer>;
}
