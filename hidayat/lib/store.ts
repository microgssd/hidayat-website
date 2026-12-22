import 'server-only';
import fs from 'node:fs/promises';
import path from 'node:path';
/**
 * Everything the site and the app save goes through this small interface.
 * With SUPABASE_URL and SUPABASE_SECRET_KEY set it uses Supabase (run supabase/schema.sql there once).
 * Without them it writes JSON files into .data/ on this machine.
 */
export type Doc = Record<string, unknown>;
export interface Store {
  get<T>(col: string, id: string): Promise<T | null>;
  set<T>(col: string, id: string, doc: T): Promise<void>;
  del(col: string, id: string): Promise<void>;
  all<T>(col: string): Promise<[string, T][]>;
  /** Documents whose field equals this text. */
  where<T>(col: string, field: string, value: string): Promise<[string, T][]>;
  /** Read, change and save one document without another request getting in between. */
  update<T>(col: string, id: string, fn: (d: T | null) => T | null): Promise<T | null>;
}
const dir = () => process.env.HIDAYAT_DATA_DIR || path.join(process.cwd(), '.data');
const g = globalThis as unknown as { __hidayatLock?: Promise<unknown> };
function locked<T>(fn: () => Promise<T>): Promise<T> {
  const run = (g.__hidayatLock ?? Promise.resolve()).then(fn, fn);
  g.__hidayatLock = run.catch(() => {});
  return run;
}
async function read(col: string): Promise<Record<string, unknown>> {
  try { return JSON.parse(await fs.readFile(path.join(dir(), `${col}.json`), 'utf8')); }
  catch (e) { if ((e as NodeJS.ErrnoException).code === 'ENOENT') return {}; throw e; }
}
async function write(col: string, data: Record<string, unknown>) {
  await fs.mkdir(dir(), { recursive: true });
  const f = path.join(dir(), `${col}.json`);
  await fs.writeFile(`${f}.tmp`, JSON.stringify(data), { mode: 0o600 });
  await fs.rename(`${f}.tmp`, f);
}
const files: Store = {
  get: (c, id) => locked(async () => { const d = await read(c); return (Object.hasOwn(d, id) ? d[id] : null) as never; }),
  set: (c, id, doc) => locked(async () => { const d = await read(c); d[id] = doc; await write(c, d); }),
  del: (c, id) => locked(async () => { const d = await read(c); delete d[id]; await write(c, d); }),
  all: (c) => locked(async () => Object.entries(await read(c)) as never),
  where: (c, f, v) => locked(async () => Object.entries(await read(c)).filter(([, d]) => (d as Doc)?.[f] === v) as never),
  update: (c, id, fn) => locked(async () => {
    const d = await read(c); const next = fn((Object.hasOwn(d, id) ? d[id] : null) as never);
    if (next === null) delete d[id]; else d[id] = next;
    await write(c, d); return next;
  }),
};
const remote = () => !!process.env.SUPABASE_URL && !!process.env.SUPABASE_SECRET_KEY;
/** One request to Supabase's table API. Each collection is a table with id, doc and rev. */
async function rest(path: string, init: RequestInit = {}): Promise<{ status: number; rows: { id: string; doc: unknown; rev: number }[] }> {
  const key = process.env.SUPABASE_SECRET_KEY!;
  const r = await fetch(`${process.env.SUPABASE_URL!.replace(/\/$/, '')}/rest/v1/${path}`, { ...init, cache: 'no-store', signal: AbortSignal.timeout(15000), headers: { apikey: key, authorization: `Bearer ${key}`, 'content-type': 'application/json', prefer: 'return=representation', ...(init.headers as Record<string, string>) } });
  if (r.status === 409) return { status: 409, rows: [] };
  if (!r.ok) throw new Error(`Supabase ${r.status}: ${(await r.text()).slice(0, 300)}`);
  const t = await r.text(); return { status: r.status, rows: t ? JSON.parse(t) : [] };
}
const q = encodeURIComponent, PAGE = 1000;
async function pages(c: string, filter = ''): Promise<[string, unknown][]> {
  const out: [string, unknown][] = [];
  for (let from = 0; ; from += PAGE) { const { rows } = await rest(`${c}?select=id,doc&order=id${filter}&limit=${PAGE}&offset=${from}`); for (const r of rows) out.push([r.id, r.doc]); if (rows.length < PAGE) return out; }
}
const supabase: Store = {
  get: async (c, id) => ((await rest(`${c}?id=eq.${q(id)}&select=doc`)).rows[0]?.doc ?? null) as never,
  set: async (c, id, doc) => { await rest(`${c}?on_conflict=id`, { method: 'POST', body: JSON.stringify({ id, doc, rev: Date.now() }), headers: { prefer: 'resolution=merge-duplicates,return=minimal' } }); },
  del: async (c, id) => { await rest(`${c}?id=eq.${q(id)}`, { method: 'DELETE', headers: { prefer: 'return=minimal' } }); },
  all: (c) => pages(c) as never,
  where: (c, f, v) => pages(c, `&doc->>${f}=eq.${q(v)}`) as never,
  /** Saves only if nobody else changed the document since it was read; otherwise reads it again and repeats. */
  update: async (c, id, fn) => {
    for (let i = 0; i < 8; i++) {
      const row = (await rest(`${c}?id=eq.${q(id)}&select=doc,rev`)).rows[0]; const next = fn((row?.doc ?? null) as never);
      if (!row) { if (next === null) return null; if ((await rest(c, { method: 'POST', body: JSON.stringify({ id, doc: next, rev: 1 }) })).status !== 409) return next; }
      else { const at = `${c}?id=eq.${q(id)}&rev=eq.${row.rev}`; const { rows } = next === null ? await rest(at, { method: 'DELETE' }) : await rest(at, { method: 'PATCH', body: JSON.stringify({ doc: next, rev: Number(row.rev) + 1 }) }); if (rows.length) return next; }
      await new Promise((r) => setTimeout(r, 20 + Math.random() * 60 * (i + 1)));
    }
    throw new ApiError('e_generic', 409);
  },
};
/** Vercel's disk is wiped between requests, so accounts stay off there until Supabase is connected. */
export const storeReady = () => remote() || !process.env.VERCEL;
export class ApiError extends Error { constructor(public code: string, public status = 400) { super(code); } }
export function store(): Store { if (!storeReady()) throw new ApiError('e_nostore', 503); return remote() ? supabase : files; }
