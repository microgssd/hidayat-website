import { handle, body, str, limit, ipOf } from '@/lib/api';
import { currentUser } from '@/lib/auth';
import { ApiError } from '@/lib/store';
import { createOrder, grant, sign, same } from '@/lib/pay';
type P = { params: Promise<{ action: string }> };
export async function POST(req: Request, { params }: P) {
  const { action } = await params;
  if (action === 'webhook') return handle(req, async () => {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET; if (!secret) throw new ApiError('e_payoff', 503);
    const raw = await req.text(); if (!same(sign(raw, secret), req.headers.get('x-razorpay-signature') ?? '')) throw new ApiError('e_generic', 401);
    const e = JSON.parse(raw); const p = e?.payload?.payment?.entity;
    if ((e.event === 'order.paid' || e.event === 'payment.captured') && p?.order_id) await grant(p.order_id, p.id).catch((x) => { if (!(x instanceof ApiError && x.status === 404)) throw x; });
    return { ok: true };
  }, { crossSite: true });
  return handle(req, async () => {
    limit(`pay:${ipOf(req)}`, 30, 10 * 60e3); const b = await body(req);
    if (action === 'order') return createOrder(str(b.item), await currentUser());
    if (action === 'verify') {
      const secret = process.env.RAZORPAY_KEY_SECRET; if (!secret) throw new ApiError('e_payoff', 503);
      const o = str(b.razorpay_order_id), p = str(b.razorpay_payment_id);
      if (!same(sign(`${o}|${p}`, secret), str(b.razorpay_signature))) throw new ApiError('e_generic', 400);
      const g = await grant(o, p); return { ok: true, item: g.item };
    }
    throw new ApiError('e_generic', 404);
  });
}
