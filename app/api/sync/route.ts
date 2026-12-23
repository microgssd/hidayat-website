import { handle, body } from '@/lib/api';
import { requireUser } from '@/lib/auth';
import { store } from '@/lib/store';
import { merge, clean, cleanShared, newer, cleanKids, mergeKids, type Shared, type Kids } from '@/lib/progress';
/** The website and the app both send what they have and get the joined result back. The newest change to each entry wins. */
export const PUT = (req: Request) => handle(req, async () => {
  const u = await requireUser(); const b = await body(req, 600000); const mine = clean(b.progress), set = cleanShared(b.prefs);
  const progress = await store().update('progress', u.id, (d) => merge(clean(d), mine));
  const prefs = set ? await store().update<Shared>('prefs', u.id, (d) => newer(d, set)) : await store().get<Shared>('prefs', u.id);
  const mk = cleanKids(b.kids); const kids = Object.keys(mk).length ? await store().update<Kids>('kids', u.id, (d) => mergeKids(cleanKids(d), mk)) : (await store().get<Kids>('kids', u.id)) ?? {};
  return { progress, prefs, kids };
});
