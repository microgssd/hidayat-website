'use client';
import { useEffect, useRef, useState } from 'react';
import { useApp } from './App'; import { Mark } from './Chrome'; import { pick } from '@/lib/i18n'; import { S2 } from '@/content/strings2';
type Verse = { ar: string; tr: string; at: string };
/**
 * Asks before the back key leaves the site. The first page of a visit is marked as the start, and after the first touch
 * the same page is added once more on top of it. Going back from there arrives at the start, where the window opens.
 */
export default function Leave({ verses }: { verses: Verse[] }) {
  const { lang, t } = useApp(); const [on, set] = useState(false), [i, setI] = useState(0), [end, setEnd] = useState(false); const dlg = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const arm = () => { document.removeEventListener('pointerup', arm); document.removeEventListener('keyup', arm); try { if (sessionStorage.getItem('hidayat:start')) return; sessionStorage.setItem('hidayat:start', '1'); } catch { return; } const s = history.state; history.replaceState({ ...s, hidayatStart: 1 }, ''); history.pushState({ ...s }, ''); };
    const back = (e: PopStateEvent) => { if (e.state?.hidayatStart) { setI(Math.floor(Math.random() * verses.length)); setEnd(false); set(true); } else set(false); };
    document.addEventListener('pointerup', arm); document.addEventListener('keyup', arm); addEventListener('popstate', back); return () => { document.removeEventListener('pointerup', arm); document.removeEventListener('keyup', arm); removeEventListener('popstate', back); };
  }, [verses.length]);
  useEffect(() => { const d = dlg.current!; if (on && !d.open) d.showModal(); if (!on && d.open) d.close(); }, [on]);
  const stay = () => { set(false); if (history.state?.hidayatStart) history.forward(); };
  const leave = () => { history.back(); setTimeout(() => setEnd(true), 600); }; const v = verses[i];
  return <dialog ref={dlg} className="leave" onCancel={(e) => { e.preventDefault(); stay(); }} aria-labelledby="leave-t"><div className="orn paper"><Mark size={56} /><h2 id="leave-t">{pick(end ? S2.byeClose : S2.byeT, lang)}</h2>
    <p className="leave-s">{pick(S2.byeTake, lang)}</p><p className="quran" lang="ar" dir="rtl">{v.ar}</p>{v.tr && <p className="tr">{v.tr}</p>}<p className="src">{v.at}</p><p>{pick(S2.byeEnd, lang)}</p>
    <div className="acts"><button className="btn" onClick={stay} autoFocus>{pick(S2.stay, lang)}</button>{!end && <button className="btn line" onClick={leave}>{t('exit')}</button>}</div></div></dialog>;
}
