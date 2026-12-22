'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useApp, ls } from './App';
import Icon from './Icon';
import { arNum, BASMALA } from '@/lib/i18n';
export default function Reader({ s, title, ayahs }: { s: number; title: string; ayahs: { ar: string; tr: string }[] }) {
  const { t, n, lang, play, toggle, playing, track, progress, put, ready, say } = useApp(); const [size, setSize] = useState(2), [show, setShow] = useState(true); const box = useRef<HTMLDivElement>(null);
  const here = track?.s === s ? track.a : 0;
  useEffect(() => { const z = Number(ls.get('size')); if (z >= 1 && z <= 4) setSize(z); if (ls.get('trans') === '0') setShow(false); }, []);
  useEffect(() => { if (here && playing) document.getElementById(`a${here}`)?.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }, [here, playing]);
  // Remember the ayah nearest the middle of the screen once the reader has settled there for a moment.
  const putR = useRef(put); putR.current = put;
  useEffect(() => {
    if (!ready) return; let cur = 0, timer: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { cur = +(e.target as HTMLElement).dataset.a!; clearTimeout(timer); timer = setTimeout(() => putR.current('last', s * 1000 + cur), 1500); } }, { rootMargin: '-45% 0px -45% 0px' });
    box.current?.querySelectorAll('[data-a]').forEach((x) => io.observe(x)); return () => { io.disconnect(); clearTimeout(timer); };
  }, [s, ready]);
  const start = (a: number, end: number) => (here === a && (end === a || track?.end === end) ? toggle() : play({ s, a, end, title }));
  const share = async (a: number) => { const url = `${location.origin}/${lang}/quran/${s}/${a}`; try { if (navigator.share) await navigator.share({ title: `${title} ${s}:${a}`, url }); else { await navigator.clipboard.writeText(url); say(t('copied')); } } catch {} };
  return <><div className="rtools"><button className="btn" onClick={() => (here ? toggle() : play({ s, a: 1, end: ayahs.length, title }))}><Icon n={here && playing ? 'pause' : 'play'} />{t(here && playing ? 'pause' : 'playSurah')}</button>
      <label><input type="checkbox" checked={show} onChange={(e) => { setShow(e.target.checked); ls.set('trans', e.target.checked ? '1' : '0'); }} />{t('showTrans')}</label>
      <label>{t('textSize')}<input type="range" min={1} max={4} value={size} onChange={(e) => { setSize(+e.target.value); ls.set('size', e.target.value); }} /></label></div>
    {s !== 1 && s !== 9 && <p className="quran basmala orn" lang="ar" dir="rtl">{BASMALA}</p>}
    <div ref={box} className={`orn paper ayahs z${size} ${show ? '' : 'solo'}`}>{ayahs.map((v, i) => { const a = i + 1, k = `mark:${s}:${a}`, m = ready && !!progress[k]?.v; return <article key={a} id={`a${a}`} data-a={a} data-now={here === a || undefined}>
      <p className="quran" lang="ar" dir="rtl">{v.ar} <span className="end">{'\u06dd' + arNum(a)}</span></p>{show && <p className="tr">{v.tr}</p>}
      <div className="atools"><Link href={`/${lang}/quran/${s}/${a}`}>{n(s)}:{n(a)}</Link><button className="ib" onClick={() => start(a, ayahs.length)} aria-label={`${t(here === a && playing ? 'pause' : 'play')} ${a}`}><Icon n={here === a && playing ? 'pause' : 'play'} size={18} /></button><button className="ib" aria-pressed={m} onClick={() => put(k, m ? 0 : 1)} aria-label={`${t('bookmark')} ${a}`}><Icon n="mark" size={18} on={m} /></button><button className="ib" onClick={() => share(a)} aria-label={`${t('share')} ${a}`}><Icon n="share" size={18} /></button></div>
    </article>; })}</div></>;
}
