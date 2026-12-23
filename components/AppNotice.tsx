'use client';
import { useEffect, useState } from 'react';
import { useApp, ls } from './App'; import Glyph from './Glyph'; import Icon from './Icon';
import { X } from '@/content/extra'; import { pick } from '@/lib/i18n';
export function AppButtons() {
  const { lang, site } = useApp(); const soon = pick(X.soon, lang);
  return <div className="stores">{([['Android', site.android], ['iPhone', site.ios]] as const).map(([n, href]) => href ? <a key={n} className="store" href={href} rel="noopener"><Glyph n="phone" size={30} /><span><b dir="ltr">{n}</b>{pick(X.download, lang)}</span></a> : <span key={n} className="store off"><Glyph n="phone" size={30} /><span><b dir="ltr">{n}</b>{soon}</span></span>)}</div>;
}
/** The small home page notice. Closing it keeps it away for a week. */
export default function AppNotice() {
  const { lang, t, site } = useApp(); const [on, set] = useState(false); const live = site.android || site.ios;
  useEffect(() => { if (Date.now() - Number(ls.get('app') ?? 0) < 7 * 864e5) return; const i = setTimeout(() => set(true), 1800); return () => clearTimeout(i); }, []);
  if (!on) return null;
  return <aside className="notice" aria-label={pick(X.appNote, lang)}><span className="notice-i"><Glyph n="phone" size={34} /></span><div><b>{pick(X.appNote, lang)}</b><p>{pick(live ? X.appText : X.appSoonText, lang)}</p><a href={`/${lang}/app`} className="notice-b">{pick(live ? X.download : X.soon, lang)}</a></div><button className="ib" onClick={() => { ls.set('app', String(Date.now())); set(false); }} aria-label={t('close')}><Icon n="close" size={18} /></button></aside>;
}
/** A message from the admin, shown at the top of the home page until the visitor closes it. */
export function SiteNotice() {
  const { lang, t, site, ready } = useApp(); const n = site.notice; const [gone, set] = useState(false); if (!ready || !n || gone || ls.get('notice') === n.id) return null;
  return <aside className="wrap sitenote orn" aria-label={t('brand')}><p>{pick(n.text, lang)}</p>{n.link && <a className="chip" href={n.link} rel="noopener">{t('all')}</a>}<button className="ib" onClick={() => { ls.set('notice', n.id); set(true); }} aria-label={t('close')}><Icon n="close" size={18} /></button></aside>;
}
