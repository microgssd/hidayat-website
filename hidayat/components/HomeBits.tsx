'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useApp, useNow } from './App';
import Icon from './Icon'; import Moon from './Moon';
import { upcoming } from '@/lib/hijri';
import { DAYS, HIJRI_MONTHS } from '@/content/days';
import { localeOf, pick } from '@/lib/i18n';
export function ContinueReading({ names }: { names: string[] }) {
  const { progress, t, n, lang, ready } = useApp(); const v = ready ? progress.last?.v ?? 0 : 0; const s = Math.floor(v / 1000), a = v % 1000;
  return s && names[s - 1] ? <Link className="btn" href={`/${lang}/quran/${s}#a${a}`}>{t('continueR')}: {names[s - 1]} {n(a)}</Link> : <Link className="btn" href={`/${lang}/quran/1`}>{t('startQuran')}</Link>;
}
export function PlayAyah({ s, a, title }: { s: number; a: number; title: string }) {
  const { play, t } = useApp(); return <button className="mini" onClick={() => play({ s, a, end: a, title })}><Icon n="play" size={18} />{t('play')}</button>;
}
/** The page about each day in content/days.ts, in the same order. */
const DAY_WAY = ['muharram', 'muharram', 'ramadan', 'qadr', 'eid-fitr', 'dhul-hijjah', 'dhul-hijjah', 'eid-adha'];
export function Upcoming({ n: count, long }: { n: number; long?: boolean }) {
  const { lang, n, t, adj, ready } = useApp(); const now = useNow(60000); if (!ready || !now) return <ol className="up" style={{ minHeight: 104 * count }} />;
  return <ol className="up">{upcoming(now, adj).slice(0, count).map((u) => { const d = DAYS[u.i]; return <li key={u.i}><span className="up-d"><Moon d={u.h.d} size={34} /><b>{n(u.h.d)}</b>{pick(HIJRI_MONTHS[u.h.m - 1], lang)}</span><div><h3><Link href={`/${lang}/occasions/${DAY_WAY[u.i]}`}>{pick(d.name, lang)}</Link></h3><p>{u.date.toLocaleDateString(localeOf(lang), { weekday: 'long', day: 'numeric', month: 'long', year: long ? 'numeric' : undefined })}</p>{long && <p>{pick(d.text, lang)}</p>}</div><span className="up-n">{u.inDays === 0 ? t('today') : u.inDays === 1 ? t('tomorrow') : t('days', { n: u.inDays })}</span></li>; })}</ol>;
}
export function AskBox() {
  const { t, lang } = useApp(); const r = useRouter(); const [q, set] = useState('');
  return <form className="askbox" onSubmit={(e) => { e.preventDefault(); if (q.trim()) try { sessionStorage.setItem('hidayat:q', q.trim()); } catch {} r.push(`/${lang}/ask`); }}><input value={q} onChange={(e) => set(e.target.value)} aria-label={t('ask')} placeholder={t('askPlaceholder')} maxLength={500} /><button className="btn">{t('askSend')}</button></form>;
}
