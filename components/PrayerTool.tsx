'use client';
import { useEffect, useState } from 'react';
import { useApp, useNow } from './App';
import { clock } from './Sky';
import { CITIES, METHODS, ORDER, qiblaOf, skyNow, type MethodId } from '@/lib/prayer';
import { localeOf } from '@/lib/i18n';
import { khatim } from '@/lib/girih';
type OE = DeviceOrientationEvent & { webkitCompassHeading?: number };
export default function PrayerTool() {
  const { t, n, lang, prefs, setPrefs, ready } = useApp(); const now = useNow(); const [msg, setMsg] = useState(''), [head, setHead] = useState<number | null>(null), [on, setOn] = useState(false);
  const live = ready && now ? skyNow(prefs, now) : null; const q = qiblaOf(prefs.place); const mine = prefs.place.name === '@';
  const locate = () => { setMsg(''); if (!navigator.geolocation) return setMsg(t('locDenied')); navigator.geolocation.getCurrentPosition((p) => setPrefs({ ...prefs, place: { name: '@', lat: p.coords.latitude, lng: p.coords.longitude, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, method: prefs.method } }), () => setMsg(t('locDenied')), { timeout: 15000, maximumAge: 600000 }); };
  useEffect(() => {
    if (!on) return; let got = false; const h = (e: Event) => { const o = e as OE; const v = o.webkitCompassHeading ?? (o.absolute && o.alpha !== null ? 360 - o.alpha : null); if (v !== null && v !== undefined) { got = true; setHead(v); } };
    addEventListener('deviceorientationabsolute', h); addEventListener('deviceorientation', h); const w = setTimeout(() => { if (!got) { setMsg(t('compassNo')); setOn(false); } }, 2500);
    return () => { clearTimeout(w); removeEventListener('deviceorientationabsolute', h); removeEventListener('deviceorientation', h); };
  }, [on, t]);
  const compass = async () => { setMsg(''); const D = globalThis.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> } | undefined; if (!D) return setMsg(t('compassNo')); try { if (D.requestPermission && (await D.requestPermission()) !== 'granted') return setMsg(t('compassNo')); } catch { return setMsg(t('compassNo')); } setOn(true); };
  return <div className="ptool"><div className="pset">
      <label>{t('city')}<select value={mine ? '@' : prefs.place.name} onChange={(e) => { const c = CITIES.find((x) => x.name === e.target.value); if (c) setPrefs({ ...prefs, place: c, method: c.method }); }}>{mine && <option value="@">{t('myLocation')}</option>}{CITIES.map((c) => <option key={c.name}>{c.name}</option>)}</select></label>
      <button className="btn line" onClick={locate}>{t('useLocation')}</button>
      <label>{t('method')}<select value={prefs.method} onChange={(e) => setPrefs({ ...prefs, method: e.target.value as MethodId })}>{Object.entries(METHODS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
      <label>{t('asrTime')}<select value={prefs.asr} onChange={(e) => setPrefs({ ...prefs, asr: e.target.value as 'hanafi' })}><option value="hanafi">{t('hanafi')}</option><option value="standard">{t('standard')}</option></select></label>
      {msg && <p role="alert" className="err">{msg}</p>}</div>
    <ol className="plist" data-testid="times">{ORDER.map((p) => <li key={p} data-next={live?.next.name === p || undefined}><span>{t(p)}</span><b>{live ? clock(live.times[p], prefs.place.tz, localeOf(lang)) : '–'}</b></li>)}</ol>
    <section className="qib"><h2>{t('qibla')}</h2><svg viewBox="0 0 240 240" role="img" aria-label={t('qiblaFrom', { d: Math.round(q) })}><g style={{ transform: `rotate(${head === null ? 0 : -head}deg)`, transformOrigin: '120px 120px' }}><path d={khatim(120, 120, 112)} className="q-s" /><circle cx="120" cy="120" r="78" className="q-r" /><text x="120" y="62" textAnchor="middle" className="q-n">N</text>{Array.from({ length: 24 }, (_, i) => <path key={i} d="M120 42v7" className="q-t" transform={`rotate(${i * 15} 120 120)`} />)}<g transform={`rotate(${q} 120 120)`}><path d="M120 34l11 44h-22z" className="q-a" /><path d="M120 78v42" className="q-l" /><rect x="110" y="8" width="20" height="20" className="q-k" /><path d="M110 14h20" className="q-g" /></g></g><circle cx="120" cy="120" r="5" className="q-c" /></svg>
      <p>{t('qiblaFrom', { d: Math.round(q) })}</p><button className="btn line" onClick={compass}>{t('compassOn')}</button></section><p className="note">{t('timesNote')}</p></div>;
}
