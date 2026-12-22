'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useApp, api } from './App';
import type { Source } from '@/lib/ask';
import type { UIKey } from '@/lib/i18n';
type A = { q: string; answer?: string | null; sources?: Source[]; ai?: boolean; left?: number; error?: UIKey };
function Text({ a, s }: { a: string; s: Source[] }) {
  return <>{a.split(/\n{2,}/).map((p, i) => <p key={i}>{p.split(/(\[[^\]\s]{1,12}\])/).map((x, j) => { const f = x.startsWith('[') && s.find((y) => `[${y.id}]` === x); return f ? <Link key={j} href={f.href} className="cite">{f.label}</Link> : x; })}</p>)}</>;
}
export default function Ask() {
  const { t, lang } = useApp(); const [q, setQ] = useState(''), [log, setLog] = useState<A[]>([]), [busy, setBusy] = useState(''); const once = useRef(false);
  const ask = async (x: string) => { x = x.trim(); if (!x || busy) return; setBusy(x); setQ(''); const r = await api<A>('ask', { q: x, lang }); setLog((l) => [{ ...r, q: x }, ...l]); if (r.error) setQ(x); setBusy(''); };
  useEffect(() => { if (once.current) return; once.current = true; try { const s = sessionStorage.getItem('hidayat:q'); if (s) { sessionStorage.removeItem('hidayat:q'); ask(s); } } catch {} }); // eslint-disable-line react-hooks/exhaustive-deps
  return <><form className="askbox" onSubmit={(e) => { e.preventDefault(); ask(q); }}><input value={q} onChange={(e) => setQ(e.target.value)} aria-label={t('ask')} placeholder={t('askPlaceholder')} maxLength={500} /><button className="btn" disabled={!!busy}>{t('askSend')}</button></form>
    <div aria-live="polite">{busy && <article className="ans"><h2>{busy}</h2><p className="think">{t('thinking')}</p></article>}{log.map((a, i) => <article className="ans" key={log.length - i}><h2>{a.q}</h2>
      {a.error ? <p className="err">{t(a.error)}{a.error === 'e_limit' && <> <Link href={`/${lang}/membership`}>{t('membership')}</Link></>}</p> : <>{a.answer ? <Text a={a.answer} s={a.sources!} /> : <p className="note">{t(a.sources?.length ? 'askOff' : 'askNone')}</p>}
        {!!a.sources?.length && <><h3>{t('askSources')}</h3><ol className="hits">{a.sources.map((s) => <li key={s.id}><Link href={s.href}><b>{s.label}</b><span className={/^\d/.test(s.id) ? 'quran' : 'arab'} lang="ar" dir="rtl">{s.ar}</span>{s.text && <span className="tr">{s.text}</span>}</Link></li>)}</ol></>}{a.left !== undefined && <p className="count">{t('left', { n: a.left })}</p>}</>}</article>)}</div></>;
}
