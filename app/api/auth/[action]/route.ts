import { handle, body, str, limit, ipOf } from '@/lib/api';
import { ApiError } from '@/lib/store';
import { signUp, login, openSession, closeSession, currentUser, publicUser, deleteUser, requireUser } from '@/lib/auth';
type P = { params: Promise<{ action: string }> };
export const GET = (req: Request, { params }: P) => handle(req, async () => {
  if ((await params).action !== 'me') throw new ApiError('e_generic', 404);
  const u = await currentUser(); return { user: u ? await publicUser(u) : null };
});
export const POST = (req: Request, { params }: P) => handle(req, async () => {
  const { action } = await params;
  if (action === 'logout') { await closeSession(); return { user: null }; }
  if (action === 'delete') { await deleteUser(await requireUser()); return { user: null }; }
  if (action !== 'signup' && action !== 'login') throw new ApiError('e_generic', 404);
  const b = await body(req);
  limit(`auth:${ipOf(req)}`, 20, 10 * 60e3); limit(`auth:${str(b.email).toLowerCase()}`, 8, 10 * 60e3);
  const u = action === 'signup' ? await signUp(str(b.name), str(b.email), str(b.password), req.headers.get('x-vercel-ip-country') ?? undefined) : await login(str(b.email), str(b.password));
  await openSession(u); return { user: await publicUser(u) };
});
