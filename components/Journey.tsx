'use client';
import Link from 'next/link';
import { useApp, useNow } from './App';
import Icon from './Icon';
import { PRAYERS, dayKey, fullDay, streak } from '@/lib/progress';
import { addDays, toHijri } from '@/lib/hijri';
import { localeOf } from '@/lib/i18n';
export default function Journey({ names }: { names: string[] }) {
  const { t, n, lang, progress: p, put, adj, me, ready } = useApp(); const now = useNow(60000); if (!ready || !now) return <div style={{ minHeight: 600 }} />;
  const day = dayKey(now), h = toHijri(now, adj); const year = h.m > 9 ? h.y + 1 : h.y; const kept = Array.from({ length: 30 }, (_, i) => p[`fast:${year}:${i + 1}`]?.v).filter(Boolean).length; const flip = (k: string) => put(k, p[k]?.v ? 0 : 1);
  const marks = Object.entries(p).filter(([k, e]) => k.startsWith('mark:') && e.v).sort((a, b) => b[1].t - a[1].t);
  return <div className="jr"><p className="note">{me ? t('savedAccount') : <Link href={`/${lang}/account`}>{t('savedLocal')}</Link>}</p>
    <section><div className="sh"><h2>{t('todaySalah')}</h2>{streak(p, now) > 0 && <span>{t('streak', { n: streak(p, now) })}</span>}</div><div className="five">{PRAYERS.map((x) => { const k = `salah:${day}:${x}`; return <button key={x} aria-pressed={!!p[k]?.v} onClick={() => flip(k)}><Icon n="check" size={26} />{t(x)}</button>; })}</div>
      <h3>{t('last7')}</h3><div className="week">{Array.from({ length: 7 }, (_, i) => addDays(now, i - 6)).map((d) => { const k = dayKey(d), c = PRAYERS.filter((x) => p[`salah:${k}:${x}`]?.v).length; return <div key={k} data-full={fullDay(p, k) || undefined}><i style={{ blockSize: `${c * 20}%` }} /><b>{n(c)}</b><span>{d.toLocaleDateString(localeOf(lang), { weekday: 'short' })}</span></div>; })}</div></section>
    <section><div className="sh"><h2>{t('fasting')} {n(year)}</h2><span>{t('fastsKept', { n: kept })}</span></div><div className="dots">{Array.from({ length: 30 }, (_, i) => <button key={i} aria-pressed={!!p[`fast:${year}:${i + 1}`]?.v} aria-label={`${t('fasting')} ${i + 1}`} onClick={() => flip(`fast:${year}:${i + 1}`)}>{n(i + 1)}</button>)}</div></section>
    <section><h2>{t('khatam')}</h2><p>{t('khatamNote')}</p><div className="dots">{Array.from({ length: 30 }, (_, i) => <button key={i} aria-pressed={!!p[`juz:${i + 1}`]?.v} aria-label={`${t('juz')} ${i + 1}`} onClick={() => flip(`juz:${i + 1}`)}>{n(i + 1)}</button>)}</div></section>
    {marks.length > 0 && <section><h2>{t('bookmarks')}</h2><ul className="refs">{marks.map(([k]) => { const [, s, a] = k.split(':'); return <li key={k}><Link href={`/${lang}/quran/${s}#a${a}`}>{names[+s - 1]} {n(`${s}:${a}`)}</Link></li>; })}</ul></section>}</div>;
}
