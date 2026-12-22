'use client';
import { useEffect, useState } from 'react';
import { useApp, api } from './App'; import Pay from './Pay';
import { CURRENCIES, GIFTS, currencyOfZone, isCurrency, money, type Currency } from '@/lib/money';
const KEY = 'hidayat:currency';
/** Gift buttons in the visitor's own currency: rupees in India, dirhams in the UAE, US dollars elsewhere. */
export default function Gifts() {
  const { t, lang } = useApp(); const [cur, set] = useState<Currency | null>(null), [abroad, setAbroad] = useState(true);
  useEffect(() => { let live = true; (async () => {
    let mine: string | null = null; try { mine = localStorage.getItem(KEY); } catch { /* private mode */ }
    const r = await api<{ currency: Currency | null; abroad: boolean }>('region').catch(() => null); if (!live) return; const all = r?.abroad !== false; setAbroad(all);
    set(!all ? 'INR' : isCurrency(mine) ? mine : isCurrency(r?.currency) ? r.currency : currencyOfZone(Intl.DateTimeFormat().resolvedOptions().timeZone));
  })(); return () => { live = false; }; }, []);
  const choose = (c: Currency) => { set(c); try { localStorage.setItem(KEY, c); } catch { /* private mode */ } };
  return <div className="giftbox" aria-busy={!cur}>{cur && <>{abroad && <fieldset className="curs"><legend>{t('curPick')}</legend>{CURRENCIES.map((c) => <button key={c} type="button" aria-pressed={c === cur} onClick={() => choose(c)}>{t(`cur${c}`)}</button>)}</fieldset>}
    <div className="gifts">{GIFTS[cur].map((g) => <Pay key={cur + g} item={`gift:${cur}:${g}`} line label={t('donate', { n: money(g, cur, lang) })} />)}</div>{abroad && <p className="note">{t('curNote')}</p>}</>}</div>;
}
