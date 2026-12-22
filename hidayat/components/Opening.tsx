'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { LANGS, LANG_NAME, type Lang } from '@/lib/i18n';
import { khatim } from '@/lib/girih';
import Girih from './Girih';
import { Mark } from './Chrome';
/** First visit: a night wall of strapwork. Choosing a language opens it as a widening eight-pointed star. */
export default function Opening({ lang }: { lang: Lang }) {
  const [on, setOn] = useState(true); const box = useRef<HTMLDivElement>(null); const path = usePathname();
  useEffect(() => { if (!document.documentElement.classList.contains('first')) { setOn(false); return; } box.current?.querySelector('button')?.focus({ preventScroll: true }); }, []);
  const open = () => {
    const end = () => { document.documentElement.classList.remove('first'); setOn(false); }; const el = box.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return end();
    const w = innerWidth, h = innerHeight, max = Math.hypot(w, h) * 0.78, t0 = performance.now(), ms = 1100; el.dataset.open = '1';
    const step = (t: number) => { const x = Math.min(1, (t - t0) / ms), e = x * x * (3 - 2 * x); el.style.clipPath = `path(evenodd, "M0 0H${w}V${h}H0Z${khatim(w / 2, h / 2, Math.max(0.1, max * e))}")`; if (x < 1) requestAnimationFrame(step); else end(); };
    requestAnimationFrame(step);
  };
  const choose = (l: Lang) => {
    try { localStorage.setItem('hidayat:seen', '1'); } catch {} document.cookie = `lang=${l};path=/;max-age=31536000;samesite=lax`;
    if (l === lang) open(); else { try { sessionStorage.setItem('hidayat:open', '1'); } catch {} window.location.href = `/${l}/${path.split('/').slice(2).join('/')}`; }
  };
  useEffect(() => { try { if (sessionStorage.getItem('hidayat:open')) { sessionStorage.removeItem('hidayat:open'); requestAnimationFrame(open); } } catch {} }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (!on) return null;
  return <div className="opening" ref={box} role="dialog" aria-modal="true" aria-label="Choose your language"><Girih from={24} angle={67.5} size={150} /><div className="op-in"><Mark size={96} /><p className="op-ar" lang="ar" dir="rtl">الهداية</p><p className="op-b">Choose your language</p><div className="op-l">{[lang, ...LANGS.filter((l) => l !== lang)].map((l) => <button key={l} lang={l === 'roman' ? 'ur-Latn' : l} onClick={() => choose(l)}>{LANG_NAME[l]}</button>)}</div></div></div>;
}
