'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useApp } from './App';
type Q = { q: string; o: string[]; ref?: [number, number] };
const mix = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export default function Quiz({ items }: { items: Q[] }) {
  const { t, n, lang } = useApp(); const [set, setSet] = useState<(Q & { m: string[] })[] | null>(null), [i, setI] = useState(0), [got, setGot] = useState<string | null>(null), [score, setS] = useState(0);
  const go = () => { setSet(mix(items).slice(0, 8).map((x) => ({ ...x, m: mix(x.o) }))); setI(0); setS(0); setGot(null); }; if (!set) return <div className="qz orn"><button className="btn" onClick={go}>{t('startQuiz')}</button></div>;
  if (i >= set.length) return <div className="qz orn"><p className="zd">{t('score', { a: score, b: set.length })}</p><button className="btn" onClick={go}>{t('reset')}</button></div>; const x = set[i], ok = got === x.o[0];
  return <div className="qz orn"><p>{t('question', { a: i + 1, b: set.length })}</p><h2>{x.q}</h2><div className="opts">{x.m.map((o) => <button key={o} disabled={got !== null} data-r={got !== null ? (o === x.o[0] ? 'yes' : o === got ? 'no' : undefined) : undefined} onClick={() => { setGot(o); if (o === x.o[0]) setS(score + 1); }}>{o}</button>)}</div>
    <div role="status">{got !== null && <><p className={ok ? 'okm' : 'err'}>{t(ok ? 'correct' : 'incorrect')}{!ok && <>: {x.o[0]}</>}</p>{x.ref && <Link href={`/${lang}/quran/${x.ref[0]}/${x.ref[1]}`}>{t('quran')} {n(`${x.ref[0]}:${x.ref[1]}`)}</Link>}</>}</div>{got !== null && <button className="btn" onClick={() => { setI(i + 1); setGot(null); }}>{t('next')}</button>}</div>;
}
