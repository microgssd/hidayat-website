'use client';
import Link from 'next/link';
import { useApp, useNow } from './App';
import Girih from './Girih';
import { archPolygon } from '@/lib/girih';
import { ORDER, skyNow, dayIn } from '@/lib/prayer';
import { toHijri } from '@/lib/hijri';
import { HIJRI_MONTHS } from '@/content/days'; import { X } from '@/content/extra'; import Glyph from './Glyph';
import { localeOf, pick } from '@/lib/i18n';
const ARCH = archPolygon();
export const PI: Record<string, string> = { fajr: 'morning', sunrise: 'morning', dhuhr: 'sun', asr: 'low', maghrib: 'set', isha: 'sleep' };
const HangLamps = () => <>{['l1', 'l2', 'l3', 'l4'].map((c) => <svg key={c} className={`hlamp ${c}`} viewBox="0 0 60 200" aria-hidden="true"><path d="M30 0V110" className="hl-s" /><circle cx="30" cy="148" r="28" className="hl-g" /><path d="M16 122 30 104l14 18z" className="hl-m" /><path d="M16 122h28l6 20-10 24H20l-10-24z" className="hl-b" /><path d="M16 122h28l6 20-10 24H20l-10-24zM10 142h40M30 122v44M23 122l-3 20 6 24M37 122l3 20-6 24M20 166h20l-4 8H24zM30 174v14" className="hl-s" /><circle cx="30" cy="190" r="3" className="hl-m" /></svg>)}</>;
const STARS = Array.from({ length: 90 }, (_, i) => [(i * 61.803) % 100, (i * 37.77) % 92, i % 5 ? 0.45 : 0.8] as const).filter(([x, y]) => !(x > 12 && x < 88 && y > 48 && y < 92));
/** Path of the sun and moon: up one side of the arch, over the top and down the other, clear of the countdown. */
const orbit = (a: number) => { const c = Math.cos(Math.PI * a), s = Math.sin(Math.PI * a); return { left: `${50 - 41 * Math.sign(c) * Math.abs(c) ** 0.35}%`, top: `${70 - 55 * s ** 0.6}%` }; };
export const clock = (d: Date, tz: string, loc: string) => d.toLocaleTimeString(loc, { hour: 'numeric', minute: '2-digit', timeZone: tz });
/** The sky as it is over the visitor right now, seen through a tiled arch. */
export default function Sky() {
  const { t, n, lang, prefs, ready, adj } = useApp(); const now = useNow(); const live = ready && now ? skyNow(prefs, now) : null; const loc = localeOf(lang);
  const left = live && now ? Math.max(0, Math.floor((+live.next.at - +now) / 1000)) : 0; const two = (x: number) => String(x).padStart(2, '0');
  const h = live && now ? toHijri(dayIn(prefs.place.tz, now), adj) : null;
  return <section className="hero" data-phase={live?.phase ?? 'dawn'}>
    <Girih from={28} angle={67.5} size={118} className="wall" /><HangLamps />
    <div className="hero-in">
      <div className="hero-t orn"><p className="hi"><Glyph n="mosque" size={24} />{pick(X.greeting, lang)}</p><h1>{t('tagline')}</h1><p>{t('memFree')}</p><div className="btns"><Link className="btn" href={`/${lang}/quran`}>{t('startQuran')}</Link><Link className="btn line" href={`/${lang}/guides/salah`}>{t('learnToday')}</Link></div></div>
      <div className="arch-w"><div className="arch a1" style={{ clipPath: ARCH }} /><div className="aw2"><div className="arch a2" style={{ clipPath: ARCH }} /></div><div className="aw3"><div className="arch sky" style={{ clipPath: ARCH }}>
        <svg viewBox="0 0 100 123" preserveAspectRatio="xMidYMid slice" className="stars" aria-hidden="true">{STARS.map(([x, y, r], i) => <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={r} style={{ animationDelay: `${(i % 9) * 0.6}s` }} />)}</svg>
        {live && <span className={live.sun ? 'orb sun' : 'orb moon'} style={orbit(live.along)} />}
        <div className="now" aria-live="off">{live && h ? <><p className="hij">{n(h.d)} {pick(HIJRI_MONTHS[h.m - 1], lang)} {n(h.y)}</p><p className="nx">{t('nextPrayer', { p: t(live.next.name) })}</p><p className="cd" dir="ltr">{n(two(Math.floor(left / 3600)))}:{n(two(Math.floor(left / 60) % 60))}:{n(two(left % 60))}</p><p className="pl">{prefs.place.name === '@' ? t('myLocation') : prefs.place.name}</p></> : <p className="cd" dir="ltr">{n('--:--:--')}</p>}</div>
        <svg className="city" viewBox="0 0 400 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 110V82h26v-9c0-9 8-10 12-16 4 6 12 7 12 16v9h26V34l-3-3v-6h3l5-15 5 15h3v6l-3 3v48h26v-14h14c0-26 24-28 38-50 14 22 38 24 38 50h14v14h26V34l-3-3v-6h3l5-15 5 15h3v6l-3 3v48h34v-7c0-7 6-8 10-13 4 5 10 6 10 13v7h46v28z" /><path className="near" d="M0 110V97h60v-6c0-6 6-7 9-11 3 4 9 5 9 11v6h210v-5c0-5 5-6 8-10 3 4 8 5 8 10v5h96v13z" /></svg>
      </div></div></div>
      <ol className="times orn" aria-label={t('prayer')}>{ORDER.map((p) => <li key={p} data-next={live?.next.name === p || undefined}><span><Glyph n={PI[p]} size={20} />{t(p)}</span><b>{live ? clock(live.times[p], prefs.place.tz, loc) : '–'}</b></li>)}<li className="more"><Link href={`/${lang}/prayer`}>{t('prayer')}</Link></li></ol>
    </div>
  </section>;
}
