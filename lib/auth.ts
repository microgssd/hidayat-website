import 'server-only';
import { randomBytes, scrypt, timingSafeEqual, createHash, randomUUID } from 'node:crypto';
import { promisify } from 'node:util';
import { cookies, headers } from 'next/headers';
import { store, storeReady, ApiError } from './store';
const kdf = promisify(scrypt) as (p: string, s: Buffer, n: number) => Promise<Buffer>;
export type User = { id: string; name: string; email: string; hash: string; created: number; admin?: boolean; memberUntil?: number; lifetime?: boolean; books?: string[]; country?: string };
export type Session = { user: string; at: number; kind?: 'web' | 'app' };
export const COOKIE = 'hidayat_session';
const YEAR = 365 * 864e5;
export const isMember = (u: Pick<User, 'lifetime' | 'memberUntil'>) => !!u.lifetime || (u.memberUntil ?? 0) > Date.now();
/** Free accounts: one browser and one phone. Members: any three devices. */
export const deviceLimit = (u: User) => (isMember(u) || u.admin ? 3 : 2);
export const canRead = (u: User | null, slug: string) => !!u && (!!u.admin || isMember(u) || !!u.books?.includes(slug));
export const emailKey = (e: string) => e.trim().toLowerCase();
const sid = (t: string) => createHash('sha256').update(t).digest('hex');

export async function hashPassword(p: string) { const s = randomBytes(16); return `${s.toString('hex')}:${(await kdf(p, s, 32)).toString('hex')}`; }
export async function checkPassword(p: string, h: string) {
  const [s, k] = h.split(':'); const a = await kdf(p, Buffer.from(s, 'hex'), 32); return timingSafeEqual(a, Buffer.from(k, 'hex'));
}
export async function signUp(name: string, email: string, password: string, country?: string) {
  email = emailKey(email);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) throw new ApiError('e_email');
  if (password.length < 8 || password.length > 200) throw new ApiError('e_password');
  const user: User = { id: randomUUID(), name: name.trim().slice(0, 60) || email.split('@')[0], email, hash: await hashPassword(password), created: Date.now(), country };
  await store().update<string>('emails', email, (d) => { if (d) throw new ApiError('e_taken', 409); return user.id; });
  await store().set('users', user.id, user);
  return user;
}
let decoy: Promise<string> | undefined;
export async function login(email: string, password: string) {
  const id = await store().get<string>('emails', emailKey(email));
  const u = id ? await store().get<User>('users', id) : null;
  // Unknown emails take as long as wrong passwords, so the answer does not reveal who has an account.
  const ok = await checkPassword(password.slice(0, 200), u?.hash ?? (await (decoy ??= hashPassword('decoy'))));
  if (!u || !ok) throw new ApiError('e_login', 401);
  return u;
}
/** Signs this device in. The app gets the token back to keep itself; a browser gets a cookie. */
export async function openSession(u: User, kind: 'web' | 'app' = 'web') {
  const token = randomBytes(32).toString('base64url');
  await store().set<Session>('sessions', sid(token), { user: u.id, at: Date.now(), kind });
  const mine = await sessionsOf(u.id);
  // The newest sign-in wins; the oldest devices are signed out once the limit is passed.
  const out = isMember(u) || u.admin ? mine.slice(3) : mine.filter(([, s]) => (s.kind ?? 'web') === kind).slice(1);
  for (const [id] of out) await store().del('sessions', id);
  if (kind === 'web') (await cookies()).set(COOKIE, token, { httpOnly: true, sameSite: 'lax', secure: process.env.HIDAYAT_INSECURE_COOKIE ? false : process.env.NODE_ENV === 'production', path: '/', maxAge: YEAR / 1000 });
  return token;
}
export async function sessionsOf(userId: string) {
  return (await store().where<Session>('sessions', 'user', userId)).sort((a, b) => b[1].at - a[1].at);
}
/** The app sends its token in the Authorization header, a browser in the cookie. */
const tokenNow = async () => (await headers()).get('authorization')?.match(/^Bearer ([\w-]{20,100})$/)?.[1] ?? (await cookies()).get(COOKIE)?.value;
export async function currentUser(): Promise<User | null> {
  const token = await tokenNow();
  if (!token || !storeReady()) return null;
  const s = await store().get<Session>('sessions', sid(token));
  if (!s || Date.now() - s.at > YEAR) return null;
  return store().get<User>('users', s.user);
}
export async function requireUser() { const u = await currentUser(); if (!u) throw new ApiError('e_auth', 401); return u; }
export async function closeSession() {
  const c = await cookies(); const token = await tokenNow();
  if (token) await store().del('sessions', sid(token));
  c.delete(COOKIE);
}
export async function deleteUser(u: User) {
  for (const [id] of await sessionsOf(u.id)) await store().del('sessions', id);
  await store().del('progress', u.id); await store().del('prefs', u.id); await store().del('kids', u.id); await store().del('emails', u.email); await store().del('users', u.id);
  for (const [id, o] of await store().where<{ user?: string }>('orders', 'user', u.id)) if (o.user === u.id) await store().update<{ user?: string }>('orders', id, (d) => d && { ...d, user: undefined });
}
export const publicUser = async (u: User) => ({ name: u.name, email: u.email, admin: !!u.admin, member: isMember(u), lifetime: !!u.lifetime, memberUntil: u.memberUntil ?? null, books: u.books ?? [], devices: (await sessionsOf(u.id)).length, deviceLimit: deviceLimit(u) });

export async function setPassword(u: User, password: string) {
  if (password.length < 8 || password.length > 200) throw new ApiError('e_password');
  const hash = await hashPassword(password); await store().update<User>('users', u.id, (d) => d && { ...d, hash });
}
/** Lets the app open the website already signed in. The code works once and for two minutes. */
export async function makeHandoff(u: User) { const c = randomBytes(24).toString('base64url'); await store().set('handoff', sid(c), { user: u.id, at: Date.now() }); return c; }
export async function useHandoff(code: string) {
  let got: { user: string; at: number } | null = null;
  await store().update<{ user: string; at: number }>('handoff', sid(code), (d) => { got = d; return null; });
  const g = got as { user: string; at: number } | null; if (!g || Date.now() - g.at > 120e3) return null;
  return store().get<User>('users', g.user);
}
