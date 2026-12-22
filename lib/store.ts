import 'server-only';
import fs from 'node:fs/promises';
import path from 'node:path';
/**
 * Everything the site saves goes through this small interface: accounts, sessions, progress, orders.
 * Today it writes JSON files into .data/ on this machine. To move to Supabase, write another object
 * with the same five methods and return it from `store()`; nothing else in the site changes.
 */
export type Doc = Record<string, unknown>;
export interface Store {
  get<T>(col: string, id: string): Promise<T | null>;
  set<T>(col: string, id: string, doc: T): Promise<void>;
  del(col: string, id: string): Promise<void>;
  all<T>(col: string): Promise<[string, T][]>;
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
  update: (c, id, fn) => locked(async () => {
    const d = await read(c); const next = fn((Object.hasOwn(d, id) ? d[id] : null) as never);
    if (next === null) delete d[id]; else d[id] = next;
    await write(c, d); return next;
  }),
};
/** Vercel's disk is wiped between requests, so accounts stay off there until a database is connected. */
export const storeReady = () => !process.env.VERCEL;
export class ApiError extends Error { constructor(public code: string, public status = 400) { super(code); } }
export function store(): Store { if (!storeReady()) throw new ApiError('e_nostore', 503); return files; }
