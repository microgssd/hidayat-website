import { randomBytes } from 'node:crypto';
import { revalidatePath } from 'next/cache';
import { handle, body, str } from '@/lib/api';
import { requireUser, isMember, sessionsOf, setPassword, deleteUser, type User } from '@/lib/auth';
import { store, ApiError } from '@/lib/store';
import { getSettings, saveSettings } from '@/lib/settings';
import { stories, changedStories, cleanStory } from '@/lib/stories';
import { SCENES } from '@/lib/scene'; import { voiceList, saveVoice, dropVoice } from '@/lib/voices';
import { ALL_STORIES } from '@/content/stories2'; import { BOOKS } from '@/content/books';
import { SAYS } from '@/content/namaz'; import type { Order } from '@/lib/pay';
type Log = { at: number; by: string; what: string };
const boss = async () => { const me = await requireUser(); if (!me.admin) throw new ApiError('e_generic', 403); return me; };
const cell = (x: unknown) => { let s = String(x ?? ''); if (/^[=+\-@\t]/.test(s)) s = `'${s}`; return `"${s.replace(/"/g, '""')}"`; };
const csv = (name: string, rows: unknown[][]) => new Response('\ufeff' + rows.map((r) => r.map(cell).join(',')).join('\r\n'), { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="${name}"` } });
const row = (u: User) => ({ id: u.id, name: u.name, email: u.email, created: u.created, country: u.country ?? '', admin: !!u.admin, member: isMember(u), lifetime: !!u.lifetime, memberUntil: u.memberUntil ?? null, books: u.books ?? [] });
const people = async () => (await store().all<User>('users')).map(([, u]) => u).sort((a, b) => b.created - a.created);
const sales = async () => (await store().all<Order>('orders')).map(([, o]) => o).filter((o) => o.paid).sort((a, b) => b.paid! - a.paid!);
export const GET = (req: Request) => handle(req, async () => {
  await boss(); const p = new URL(req.url).searchParams, v = p.get('view') ?? 'overview';
  if (p.get('csv') === 'people') return csv('hidayat-people.csv', [['Joined', 'Name', 'Email', 'Country', 'Member', 'Until', 'Books'], ...(await people()).map((u) => [new Date(u.created).toISOString(), u.name, u.email, u.country, u.lifetime ? 'Lifetime' : isMember(u) ? 'Yes' : 'No', !u.lifetime && u.memberUntil ? new Date(u.memberUntil).toISOString() : '', (u.books ?? []).join(' ')])]);
  if (p.get('csv') === 'backup') { const all = { made: new Date().toISOString(), people: (await people()).map(row), orders: await sales(), settings: await getSettings(), stories: await changedStories(), log: (await store().get<Log[]>('settings', 'log')) ?? [] }; return new Response(JSON.stringify(all, null, 1), { headers: { 'content-type': 'application/json; charset=utf-8', 'content-disposition': 'attachment; filename="hidayat-backup.json"' } }); }
  if (p.get('csv')) return csv('hidayat-sales.csv', [['Date', 'Item', 'Currency', 'Amount', 'Buyer', 'Order', 'Payment'], ...(await sales()).map((o) => [new Date(o.paid!).toISOString(), o.item, o.currency ?? 'INR', o.amount ?? o.rupees, o.email ?? '', o.id, o.payment])]);
  if (v === 'people') { const q = (p.get('q') ?? '').trim().toLowerCase(), at = Math.max(0, +(p.get('from') ?? 0) || 0); const hit = (await people()).filter((u) => !q || u.email.includes(q) || u.name.toLowerCase().includes(q)); return { total: hit.length, people: hit.slice(at, at + 50).map(row) }; }
  if (v === 'person') { const u = await store().get<User>('users', p.get('id') ?? ''); if (!u) throw new ApiError('e_generic', 404); const [ses, ords] = [await sessionsOf(u.id), await store().where<Order>('orders', 'user', u.id)]; return { person: row(u), devices: ses.map(([, s]) => ({ kind: s.kind ?? 'web', at: s.at })), orders: ords.map(([, o]) => o).filter((o) => o.paid).map((o) => ({ id: o.id, item: o.item, rupees: o.rupees, currency: o.currency, amount: o.amount, paid: o.paid })) }; }
  if (v === 'sales') return { orders: (await sales()).slice(0, 300) };
  if (v === 'stories') { const st = await getSettings(), mine = await changedStories(); return { stories: (await stories(true)).map((s) => ({ ...s, hidden: st.hiddenStories.includes(s.slug), builtIn: ALL_STORIES.some((x) => x.slug === s.slug), changed: mine.some((x) => x.slug === s.slug) })), scenes: SCENES }; }
  if (v === 'voices') return { voices: await voiceList() };
  if (v === 'settings') return { settings: await getSettings(), books: BOOKS.map((b) => ({ slug: b.slug, title: b.title[0] })) };
  if (v === 'log') return { log: (await store().get<Log[]>('settings', 'log')) ?? [] };
  const us = await people(), pd = await sales(), day = Date.now() - 30 * 864e5, ses = await store().all<{ at: number; kind?: string }>('sessions');
  const today = Math.floor(Date.now() / 864e5), days = Array.from({ length: 30 }, (_, i) => ({ day: (today - 29 + i) * 864e5, people: 0, rupees: 0 })); for (const u of us) { const x = days[Math.floor(u.created / 864e5) - today + 29]; if (x) x.people++; } for (const o of pd) { const x = days[Math.floor(o.paid! / 864e5) - today + 29]; if (x) x.rupees += o.rupees; }
  const abroad = pd.reduce<Record<string, number>>((a, o) => { if (o.currency) a[o.currency] = (a[o.currency] ?? 0) + (o.amount ?? 0); return a; }, {});
  const best = Object.entries(pd.filter((o) => !o.currency).reduce<Record<string, [number, number]>>((a, o) => { const x = (a[o.item] ??= [0, 0]); x[0]++; x[1] += o.rupees; return a; }, {})).sort((a, b) => b[1][1] - a[1][1]).slice(0, 5).map(([item, [count, rupees]]) => ({ item, count, rupees })); const st = await getSettings();
  return { days, best, abroad, latest: us.slice(0, 5).map(row), orders: pd.slice(0, 5), voices: Object.keys(await voiceList()).length, voicesOf: Object.keys(SAYS).length, stories: (await stories(true)).length, todo: { android: !st.android, ios: !st.ios, pay: !process.env.RAZORPAY_KEY_ID }, users: us.length, members: us.filter(isMember).length, newUsers: us.filter((u) => u.created > day).length, revenue: pd.reduce((a, o) => a + o.rupees, 0), revenue30: pd.filter((o) => o.paid! > day).reduce((a, o) => a + o.rupees, 0), onApp: ses.filter(([, s]) => s.kind === 'app').length, onWeb: ses.filter(([, s]) => s.kind !== 'app').length, log: ((await store().get<Log[]>('settings', 'log')) ?? []).slice(0, 20) };
});
export const POST = (req: Request) => handle(req, async () => {
  const me = await boss(), b = await body(req, 3_000_000), act = str(b.do); let what = act, out: unknown = { ok: true };
  const one = async () => { const u = await store().get<User>('users', str(b.id)); if (!u) throw new ApiError('e_generic', 404); return u; };
  const change = async (fn: (u: User) => User) => { const u = await one(); await store().update<User>('users', u.id, (d) => d && fn(d)); return u; };
  if (act === 'member') { const n = Math.round(Number(b.days)); if (b.plan !== 'lifetime' && b.plan !== 'none' && !(n >= 1 && n <= 3650)) throw new ApiError('e_generic'); const u = await change((x) => b.plan === 'lifetime' ? { ...x, lifetime: true } : b.plan === 'none' ? { ...x, lifetime: false, memberUntil: undefined } : { ...x, memberUntil: Math.max(Date.now(), x.memberUntil ?? 0) + n * 864e5 }); what = `${b.plan === 'none' ? 'Ended membership of' : b.plan === 'lifetime' ? 'Gave lifetime membership to' : `Added ${n} days for`} ${u.email}`; }
  else if (act === 'book') { const s = str(b.slug); if (!BOOKS.some((x) => x.slug === s)) throw new ApiError('e_generic'); const u = await change((x) => ({ ...x, books: b.on ? [...new Set([...(x.books ?? []), s])] : (x.books ?? []).filter((y) => y !== s) })); what = `${b.on ? 'Opened' : 'Closed'} ${s} for ${u.email}`; }
  else if (act === 'admin') { if (str(b.id) === me.id) throw new ApiError('e_generic'); const u = await change((x) => ({ ...x, admin: !!b.on })); what = `${b.on ? 'Made' : 'Removed'} admin: ${u.email}`; }
  else if (act === 'signout') { const u = await one(); for (const [id] of await sessionsOf(u.id)) await store().del('sessions', id); what = `Signed out ${u.email} everywhere`; }
  else if (act === 'password') { const u = await one(); const pw = randomBytes(9).toString('base64url'); await setPassword(u, pw); for (const [id] of await sessionsOf(u.id)) await store().del('sessions', id); what = `Reset password of ${u.email}`; out = { password: pw }; }
  else if (act === 'delete') { if (str(b.id) === me.id) throw new ApiError('e_generic'); await deleteUser(await one()); what = 'Deleted an account'; }
  else if (act === 'settings') { out = { settings: await saveSettings((b.settings ?? {}) as Record<string, unknown>) }; what = `Changed ${Object.keys((b.settings ?? {}) as object).join(', ')}`; }
  else if (act === 'story') { const s = cleanStory((b.story ?? {}) as Record<string, unknown>); await store().set('stories', s.slug, s); what = `Saved story ${s.slug}`; }
  else if (act === 'story-reset') { await store().del('stories', str(b.slug)); what = `${ALL_STORIES.some((s) => s.slug === b.slug) ? 'Restored' : 'Deleted'} story ${str(b.slug).slice(0, 40)}`; }
  else if (act === 'voice') { out = { at: await saveVoice(str(b.id), typeof b.data === 'string' ? b.data : '', me.email) }; what = `Saved the recording of ${str(b.id)}`; }
  else if (act === 'voice-drop') { await dropVoice(str(b.id)); what = `Removed the recording of ${str(b.id)}`; }
  else throw new ApiError('e_generic', 404);
  await store().update<Log[]>('settings', 'log', (d) => [{ at: Date.now(), by: me.email, what }, ...(d ?? [])].slice(0, 200));
  if (['settings', 'story', 'story-reset'].includes(act)) revalidatePath('/', 'layout'); return out;
});
