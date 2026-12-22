'use client';
import { useState } from 'react';
import { useApp, useNow } from './App';
import { Upcoming } from './HomeBits';
import Icon from './Icon'; import Moon from './Moon'; import { Title } from './Ui';
import { addDays, monthOf, toHijri } from '@/lib/hijri';
import { DAYS, HIJRI_MONTHS } from '@/content/days';
import { localeOf, pick } from '@/lib/i18n';
export default function CalendarTool() {
  const { t, n, lang, adj, setAdj, ready } = useApp(); const now = useNow(60000); const [off, setOff] = useState(0); const loc = localeOf(lang); if (!ready || !now) return <div style={{ minHeight: 700 }} />;
  let anchor = addDays(now, 0); for (let i = 0; i < Math.abs(off); i++) { const m = monthOf(anchor, adj); anchor = off > 0 ? addDays(m[m.length - 1], 1) : addDays(m[0], -1); }
  const days = monthOf(anchor, adj), h = toHijri(days[0], adj); const same = (a: Date, b: Date) => a.toDateString() === b.toDateString(); const f = (d: Date) => d.toLocaleDateString(loc, { month: 'long', year: 'numeric' });
  return <><div className="orn paper"><div className="calh"><button className="ib rev" onClick={() => setOff(off - 1)} aria-label={t('prev')}><Icon n="next" /></button><div><Moon d={h.m === toHijri(now, adj).m && h.y === toHijri(now, adj).y ? toHijri(now, adj).d : 15} size={74} /><h2>{pick(HIJRI_MONTHS[h.m - 1], lang)} {n(h.y)}</h2><p>{f(days[0]) === f(days[days.length - 1]) ? f(days[0]) : `${f(days[0])} – ${f(days[days.length - 1])}`}</p></div><button className="ib" onClick={() => setOff(off + 1)} aria-label={t('next')}><Icon n="next" /></button></div>
    <div className="cal">{Array.from({ length: 7 }, (_, i) => <span key={i} className="wd">{new Date(2024, 0, 7 + i).toLocaleDateString(loc, { weekday: 'short' })}</span>)}{days.map((d, i) => { const ev = DAYS.find((x) => x.m === h.m && x.d === i + 1); return <div key={i} style={i ? undefined : { gridColumnStart: d.getDay() + 1 }} data-today={same(d, now) || undefined} data-ev={!!ev || undefined}><Moon d={i + 1} /><b>{n(i + 1)}</b><span>{n(d.getDate())}</span>{ev && <em>{pick(ev.name, lang)}</em>}</div>; })}</div></div>
    <div className="adj"><label>{t('adjust')}<select value={adj} onChange={(e) => setAdj(+e.target.value)}>{[-2, -1, 0, 1, 2].map((x) => <option key={x} value={x}>{x > 0 ? `+${n(x)}` : n(x)}</option>)}</select></label><p>{t('adjustNote')}</p></div>
    <Title icon="calendar">{t('upcoming')}</Title><Upcoming n={8} long /></>;
}
