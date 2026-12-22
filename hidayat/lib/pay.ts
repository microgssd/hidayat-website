import 'server-only';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { store, ApiError } from './store';
import type { User } from './auth';
import { BOOKS } from '../content/books';
import { getSettings } from './settings';
export const GIFTS = [101, 251, 501, 1001];
export type Order = { id: string; item: string; rupees: number; user?: string; at: number; paid?: number; payment?: string; email?: string };
export const payReady = () => !!process.env.RAZORPAY_KEY_ID && !!process.env.RAZORPAY_KEY_SECRET;
export async function priceOf(item: string) {
  const st = await getSettings(); if (item === 'monthly' || item === 'lifetime') return st[item];
  const [k, v] = item.split(':');
  if (k === 'book') return st.hiddenBooks.includes(v) ? null : BOOKS.some((b) => b.slug === v) ? st.books[v] : null;
  if (k === 'gift' && GIFTS.includes(+v)) return +v;
  return null;
}
export async function createOrder(item: string, user: User | null) {
  const rupees = await priceOf(item); if (!rupees) throw new ApiError('e_generic');
  if (!user && !item.startsWith('gift:')) throw new ApiError('e_auth', 401);
  if (!payReady()) throw new ApiError('e_payoff', 503);
  const auth = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString('base64');
  const r = await fetch(`${process.env.RAZORPAY_API_BASE || 'https://api.razorpay.com'}/v1/orders`, { method: 'POST', signal: AbortSignal.timeout(20000), headers: { 'content-type': 'application/json', authorization: `Basic ${auth}` }, body: JSON.stringify({ amount: rupees * 100, currency: 'INR', notes: { item } }) });
  if (!r.ok) throw new Error(`Razorpay ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const { id } = (await r.json()) as { id: string };
  await store().set<Order>('orders', id, { id, item, rupees, user: user?.id, email: user?.email, at: Date.now() });
  return { order: id, amount: rupees * 100, key: process.env.RAZORPAY_KEY_ID!, name: user?.name ?? '', email: user?.email ?? '' };
}
export const sign = (msg: string, secret: string) => createHmac('sha256', secret).update(msg).digest('hex');
export const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
/** Hands over what was bought. Safe to call twice: the page and the webhook may both report the same payment. */
export async function grant(orderId: string, payment: string) {
  let first = false, order: Order | null = null;
  await store().update<Order>('orders', orderId, (o) => { if (o && !o.paid) { first = true; o = { ...o, paid: Date.now(), payment }; } order = o; return o; });
  const o = order as Order | null; if (!o) throw new ApiError('e_generic', 404);
  if (first && o.user) await store().update<User>('users', o.user, (u) => {
    if (!u) return u;
    if (o.item === 'lifetime') return { ...u, lifetime: true };
    if (o.item === 'monthly') return { ...u, memberUntil: Math.max(Date.now(), u.memberUntil ?? 0) + 30 * 864e5 };
    if (o.item.startsWith('book:')) return { ...u, books: [...new Set([...(u.books ?? []), o.item.slice(5)])] };
    return u;
  });
  return o;
}
