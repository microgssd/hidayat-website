import 'server-only';
import { NextResponse } from 'next/server';
import { ApiError } from './store';
const g = globalThis as unknown as { __hits?: Map<string, number[]> };
export const ipOf = (r: Request) => (r.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'local';
export function limit(key: string, max: number, ms: number) {
  const m = (g.__hits ??= new Map()); const now = Date.now();
  if (m.size > 5000) for (const [k, v] of m) if (now - v[v.length - 1] > 864e5) m.delete(k);
  const h = ((m.get(key) ?? []) as number[]).filter((t) => now - t < ms);
  if (h.length >= max) throw new ApiError('e_rate', 429);
  h.push(now); m.set(key, h);
}
/** Runs a handler, refuses cross-site posts, and turns errors into a code the page can translate. */
export async function handle(req: Request, fn: () => Promise<unknown>, opts: { crossSite?: boolean } = {}) {
  try {
    if (req.method !== 'GET' && !opts.crossSite) {
      const o = req.headers.get('origin');
      if (o && new URL(o).host !== (req.headers.get('x-forwarded-host') ?? req.headers.get('host'))) throw new ApiError('e_generic', 403);
    }
    const out = await fn();
    return out instanceof Response ? out : NextResponse.json(out ?? { ok: true }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (e) {
    if (e instanceof ApiError) return NextResponse.json({ error: e.code }, { status: e.status });
    console.error(e);
    return NextResponse.json({ error: 'e_generic' }, { status: 500 });
  }
}
export async function body(req: Request, max = 20000): Promise<Record<string, unknown>> {
  const t = await req.text(); if (t.length > max) throw new ApiError('e_generic', 413);
  try { const j = JSON.parse(t || '{}'); if (j && typeof j === 'object' && !Array.isArray(j)) return j; } catch {}
  throw new ApiError('e_generic');
}
export const str = (x: unknown) => (typeof x === 'string' ? x : '');
