'use client';
import { useState } from 'react';
import { useApp } from './App';
import { zakat, amount } from '@/lib/zakat';
import type { UIKey } from '@/lib/i18n';
const F: [string, UIKey][] = [['cash', 'cash'], ['metal', 'goldVal'], ['stock', 'business'], ['owed', 'owed'], ['debts', 'debts']];
export default function Zakat() {
  const { t, n } = useApp(); const [basis, setB] = useState<'silver' | 'gold'>('silver'); const [v, setV] = useState<Record<string, string>>({}); const g = (k: string) => amount(v[k] ?? ''); const r = zakat({ basis, price: g('price'), cash: g('cash'), metal: g('metal'), stock: g('stock'), owed: g('owed'), debts: g('debts') }); const fm = (x: number) => n(x.toLocaleString('en-IN', { maximumFractionDigits: 2 }));
  const field = (k: string, l: UIKey) => <label key={k}>{t(l)}<input inputMode="decimal" value={v[k] ?? ''} name={k} onChange={(e) => setV({ ...v, [k]: e.target.value })} placeholder={n(0)} /></label>;
  return <div className="zk"><div className="form orn"><label>{t('nisabBasis')}<select value={basis} onChange={(e) => setB(e.target.value as 'gold')}><option value="silver">{t('silver')}</option><option value="gold">{t('gold')}</option></select></label>{field('price', basis === 'silver' ? 'silverPrice' : 'goldPrice')}{F.map(([k, l]) => field(k, l))}</div>
    <div className="zr orn" aria-live="polite"><dl><div><dt>{t('netWealth')}</dt><dd>{fm(r.net)}</dd></div><div><dt>{t('nisab')}</dt><dd>{r.nisab ? fm(r.nisab) : '–'}</dd></div></dl><p className="zl">{t('zakatDue')}</p><p className="zd" data-testid="due">{r.nisab ? fm(r.due) : '–'}</p>{!r.nisab ? <p>{t('enterPrice')}</p> : r.due === 0 && <p>{t('belowNisab')}</p>}</div><p className="note">{t('zakatNote')}</p></div>;
}
