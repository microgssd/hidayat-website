import { NextResponse } from 'next/server';
import { handle, body, str, limit, ipOf } from '@/lib/api';
import { ApiError } from '@/lib/store';
import { signUp, login, openSession, closeSession, currentUser, publicUser, deleteUser, requireUser, checkPassword, setPassword, makeHandoff, useHandoff } from '@/lib/auth';
type P = { params: Promise<{ action: string }> };
const isApp = (req: Request) => req.headers.get('x-hidayat-app') === '1';
export const GET = (req: Request, { params }: P) => handle(req, async () => {
  const { action } = await params;
  if (action === 'handoff') {
    limit(`hand:${ipOf(req)}`, 30, 10 * 60e3); const q = new URL(req.url).searchParams, to = q.get('to') ?? '';
    const u = await useHandoff(q.get('c') ?? ''); if (u) await openSession(u);
    return new NextResponse(null, { status: 303, headers: { location: /^\/(en|ar|ur|roman|bn)(\/[a-z0-9-]+){0,3}$/.test(to) ? to : '/en/account', 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' } });
  }
  if (action !== 'me') throw new ApiError('e_generic', 404);
  const u = await currentUser(); return { user: u ? await publicUser(u) : null };
});
export const POST = (req: Request, { params }: P) => handle(req, async () => {
  const { action } = await params;
  if (action === 'logout') { await closeSession(); return { user: null }; }
  if (action === 'delete') { await deleteUser(await requireUser()); if (!isApp(req)) await closeSession(); return { user: null }; }
  if (action === 'handoff') return { code: await makeHandoff(await requireUser()) };
  if (action === 'password') { const u = await requireUser(); limit(`pw:${u.id}`, 8, 10 * 60e3); const b = await body(req); if (!(await checkPassword(str(b.current).slice(0, 200), u.hash))) throw new ApiError('e_login', 401); await setPassword(u, str(b.password)); return { ok: true }; }
  if (action !== 'signup' && action !== 'login') throw new ApiError('e_generic', 404);
  const b = await body(req);
  limit(`auth:${ipOf(req)}`, 20, 10 * 60e3); limit(`auth:${str(b.email).toLowerCase()}`, 8, 10 * 60e3);
  const u = action === 'signup' ? await signUp(str(b.name), str(b.email), str(b.password), req.headers.get('x-vercel-ip-country') ?? undefined) : await login(str(b.email), str(b.password));
  const token = await openSession(u, isApp(req) ? 'app' : 'web'); return { user: await publicUser(u), ...(isApp(req) ? { token } : {}) };
});
