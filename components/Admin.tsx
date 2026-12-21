'use client';
import { useEffect, useState } from 'react';
import { api } from './App';
type D = { users: number; members: number; revenue: number; orders: { id: string; item: string; rupees: number; email?: string; paid: number }[]; recent: { name: string; email: string; created: number; member: boolean; country: string }[] };
const d = (x: number) => new Date(x).toLocaleDateString('en-GB', { dateStyle: 'medium' });
export default function Admin() {
  const [x, set] = useState<D | null>(null); useEffect(() => { api<D>('admin').then((r) => { if (!r.error) set(r); }); }, []); if (!x) return <p>Loading</p>;
  return <div className="adm" dir="ltr" lang="en"><dl className="stats"><div><dt>Accounts</dt><dd>{x.users}</dd></div><div><dt>Members</dt><dd>{x.members}</dd></div><div><dt>Received</dt><dd>₹{x.revenue.toLocaleString('en-IN')}</dd></div></dl>
    <div className="sh"><h2>Sales</h2><a href="/api/admin?csv=1">Download all sales (CSV)</a></div>{x.orders.length ? <div className="tw"><table><thead><tr><th>Date</th><th>Item</th><th>Amount</th><th>Buyer</th></tr></thead><tbody>{x.orders.map((o) => <tr key={o.id}><td>{d(o.paid)}</td><td>{o.item}</td><td>₹{o.rupees}</td><td>{o.email ?? 'Guest'}</td></tr>)}</tbody></table></div> : <p>No sales yet.</p>}
    <h2>Newest accounts</h2><div className="tw"><table><thead><tr><th>Name</th><th>Email</th><th>Joined</th><th>Country</th><th>Member</th></tr></thead><tbody>{x.recent.map((u) => <tr key={u.email}><td>{u.name}</td><td>{u.email}</td><td>{d(u.created)}</td><td>{u.country || 'Unknown'}</td><td>{u.member ? 'Yes' : 'No'}</td></tr>)}</tbody></table></div></div>;
}
