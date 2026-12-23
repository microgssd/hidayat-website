'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useApp, api } from './App';
import type { UIKey } from '@/lib/i18n';
type RZ = new (o: Record<string, unknown>) => { open: () => void };
const script = () => new Promise<boolean>((ok) => { if ((window as unknown as { Razorpay?: RZ }).Razorpay) return ok(true); const s = document.createElement('script'); s.src = 'https://checkout.razorpay.com/v1/checkout.js'; s.onload = () => ok(true); s.onerror = () => ok(false); document.head.append(s); });
export default function Pay({ item, label, line }: { item: string; label: string; line?: boolean }) {
  const { t, lang, refreshMe, me } = useApp(); const r = useRouter(); const [busy, setBusy] = useState(false), [msg, setMsg] = useState<UIKey | ''>('');
  const pay = async () => {
    setMsg(''); if (!me && !item.startsWith('gift:')) { r.push(`/${lang}/account`); return; } setBusy(true);
    const o = await api<{ order: string; amount: number; currency: string; key: string; name: string; email: string }>('pay/order', { item }); if (o.error) { setBusy(false); return setMsg(o.error); }
    if (!(await script())) { setBusy(false); return setMsg('e_generic'); } setBusy(false);
    new (window as unknown as { Razorpay: RZ }).Razorpay({ key: o.key, order_id: o.order, amount: o.amount, currency: o.currency, name: 'Al Hidayat', description: label, prefill: { name: o.name, email: o.email }, theme: { color: '#0B5A41' },
      handler: async (x: unknown) => { const v = await api('pay/verify', x); setMsg(v.error ?? 'thanks'); if (!v.error) { await refreshMe(); r.refresh(); } } }).open();
  };
  return <span className="pay"><button className={line ? 'btn line' : 'btn'} disabled={busy} onClick={pay}>{label}</button>{msg && <span role="status" className={msg === 'thanks' ? 'okm' : 'err'}>{t(msg)}</span>}</span>;
}
