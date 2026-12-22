import 'server-only';
import { store, storeReady, ApiError } from './store';
type Use = { day: string; n: number };
const g = globalThis as unknown as { __use?: Map<string, Use> };
const today = () => new Date().toISOString().slice(0, 10);
async function change(who: string, fn: (u: Use) => Use) {
  const step = (d: Use | null) => fn(d && d.day === today() ? d : { day: today(), n: 0 });
  if (storeReady()) return (await store().update<Use>('usage', who, step))!;
  const m = (g.__use ??= new Map()); const next = step(m.get(who) ?? null); m.set(who, next); return next;
}
export async function takeQuestion(who: string, max: number) {
  const u = await change(who, (x) => { if (x.n >= max) throw new ApiError('e_limit', 429); return { ...x, n: x.n + 1 }; });
  return max - u.n;
}
/** A question that failed on our side is not counted. */
export const giveBack = (who: string) => change(who, (x) => ({ ...x, n: Math.max(0, x.n - 1) }));
