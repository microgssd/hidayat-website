'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useApp } from './App';
import { ContinueReading } from './HomeBits';
import type { Surah } from '@/lib/data';
const flat = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/[^\p{L}\p{N}]/gu, '');
export default function SurahList({ list, juz }: { list: Surah[]; juz: [number, number][] }) {
  const { t, n, lang } = useApp(); const [q, set] = useState(''); const [tab, setTab] = useState<'s' | 'j'>('s'); const f = flat(q); const ar = lang === 'ar' || lang === 'ur';
  const hit = list.filter((s) => !f || String(s.n) === f || flat(s.name).includes(f) || flat(s.ar).includes(f) || (lang === 'en' && flat(s.en).includes(f)));
  return <><div className="qtop"><ContinueReading names={list.map((s) => (ar ? s.ar : s.name))} /><Link className="btn line" href={`/${lang}/search`}>{t('searchQuran')}</Link></div>
    <div className="seg" role="group"><button aria-pressed={tab === 's'} onClick={() => setTab('s')}>{t('surahs')}</button><button aria-pressed={tab === 'j'} onClick={() => setTab('j')}>{t('juz')}</button></div>
    {tab === 's' ? <><input className="find" type="search" value={q} onChange={(e) => set(e.target.value)} placeholder={t('findSurah')} aria-label={t('findSurah')} />
      {hit.length ? <ol className="surahs">{hit.map((s) => <li key={s.n}><Link href={`/${lang}/quran/${s.n}`}><span className="rub">{n(s.n)}</span><span className="sn"><b>{ar ? s.ar : s.name}</b><span>{lang === 'en' ? `${s.en}, ` : ''}{t(s.place)}, {t('ayahs', { n: s.count })}</span></span>{!ar && <span className="sa" lang="ar" dir="rtl">{s.ar.replace(/^\S+\s/, '')}</span>}</Link></li>)}</ol> : <p className="empty">{t('noMatch')}</p>}</>
      : <ol className="surahs">{juz.map(([s, a], i) => <li key={i}><Link href={`/${lang}/quran/${s}#a${a}`}><span className="rub">{n(i + 1)}</span><span className="sn"><b>{t('juz')} {n(i + 1)}</b><span>{ar ? list[s - 1].ar : list[s - 1].name} {n(a)}</span></span></Link></li>)}</ol>}</>;
}
