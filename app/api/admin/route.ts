import { handle } from '@/lib/api';
import { requireUser, isMember, type User } from '@/lib/auth';
import { store, ApiError } from '@/lib/store';
import type { Order } from '@/lib/pay';
const cell = (x: unknown) => { let s = String(x ?? ''); if (/^[=+\-@\t]/.test(s)) s = `'${s}`; return `"${s.replace(/"/g, '""')}"`; };
export const GET = (req: Request) => handle(req, async () => {
  const me = await requireUser(); if (!me.admin) throw new ApiError('e_generic', 403);
  const users = (await store().all<User>('users')).map(([, u]) => u);
  const paid = (await store().all<Order>('orders')).map(([, o]) => o).filter((o) => o.paid).sort((a, b) => b.paid! - a.paid!);
  if (new URL(req.url).searchParams.get('csv')) {
    const rows = [['Date', 'Item', 'Rupees', 'Buyer', 'Order', 'Payment'], ...paid.map((o) => [new Date(o.paid!).toISOString(), o.item, o.rupees, o.email ?? '', o.id, o.payment])];
    return new Response('\ufeff' + rows.map((r) => r.map(cell).join(',')).join('\r\n'), { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="hidayat-sales.csv"' } });
  }
  return { users: users.length, members: users.filter(isMember).length, revenue: paid.reduce((a, o) => a + o.rupees, 0), orders: paid.slice(0, 100),
    recent: users.sort((a, b) => b.created - a.created).slice(0, 100).map((u) => ({ name: u.name, email: u.email, created: u.created, member: isMember(u), country: u.country ?? '' })) };
});
