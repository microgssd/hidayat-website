'use client';
import { useRef, useState } from 'react';
import { useApp, useNow } from './App';
import { dayKey } from '@/lib/progress';
const D = [['سُبْحَانَ اللَّهِ', 'SubhanAllah'], ['الْحَمْدُ لِلَّهِ', 'Alhamdulillah'], ['اللَّهُ أَكْبَرُ', 'Allahu Akbar'], ['لَا إِلَهَ إِلَّا اللَّهُ', 'La ilaha illallah'], ['أَسْتَغْفِرُ اللَّهَ', 'Astaghfirullah']];
export default function Tasbih() {
  const { t, n, lang, progress, put } = useApp(); const now = useNow(60000); const [i, setI] = useState(0), [c, setC] = useState(0), [goal, setGoal] = useState(33); const key = now ? `tasbih:${dayKey(now)}` : ''; const total = key ? progress[key]?.v ?? 0 : 0; const pos = c === 0 ? 0 : ((c - 1) % goal) + 1; const beads = Math.min(goal, 33);
  // Fast taps can land before the screen redraws, so the counts are kept outside the render as well.
  const cr = useRef(c), tt = useRef(0); cr.current = c; tt.current = total;
  const tap = () => { const x = ++cr.current; setC(x); put(`tasbih:${dayKey(new Date())}`, ++tt.current); try { navigator.vibrate?.(x % goal === 0 ? [40, 60, 40] : 12); } catch {} };
  return <div className="tas orn paper"><div className="chips" role="group">{D.map((d, j) => <button key={j} aria-pressed={i === j} onClick={() => { setI(j); setC(0); }}>{lang === 'ar' || lang === 'ur' ? d[0] : d[1]}</button>)}</div>
    <button className="tap" onClick={tap}><svg viewBox="0 0 320 320" aria-hidden="true">{Array.from({ length: beads }, (_, b) => { const a = (b / beads) * 2 * Math.PI - Math.PI / 2; return <circle key={b} cx={160 + 142 * Math.cos(a)} cy={160 + 142 * Math.sin(a)} r={b % 11 === 0 ? 11 : 9} data-on={b < Math.ceil((pos / goal) * beads) || undefined} />; })}</svg><span className="tap-in"><span className="arab" lang="ar" dir="rtl">{D[i][0]}</span><b>{n(pos)}</b><span>{t('tap')}</span></span></button>
    <dl><div><dt>{t('target')}</dt><dd><select value={goal} aria-label={t('target')} onChange={(e) => { setGoal(+e.target.value); setC(0); }}>{[33, 34, 99, 100].map((g) => <option key={g} value={g}>{n(g)}</option>)}</select></dd></div><div><dt>{t('rounds')}</dt><dd>{n(Math.floor(c / goal))}</dd></div><div><dt>{t('total')}</dt><dd data-testid="total">{n(total)}</dd></div></dl><button className="txt" onClick={() => setC(0)}>{t('reset')}</button></div>;
}
