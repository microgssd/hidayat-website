import { handle, body } from '@/lib/api';
import { requireUser } from '@/lib/auth';
import { store } from '@/lib/store';
import { merge, clean } from '@/lib/progress';
export const GET = (req: Request) => handle(req, async () => ({ progress: clean(await store().get('progress', (await requireUser()).id)) }));
export const PUT = (req: Request) => handle(req, async () => {
  const u = await requireUser(); const b = clean(await body(req, 200000));
  return { progress: await store().update('progress', u.id, (d) => merge(clean(d), b)) };
});
