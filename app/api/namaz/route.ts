import { handle } from '@/lib/api'; import { store, ApiError } from '@/lib/store'; import { voiceList, type Voice } from '@/lib/voices'; import { SAYS } from '@/content/namaz';
export const dynamic = 'force-dynamic';
/** Without an id: the list of recordings. With one: the sound itself, in parts if the player asks for parts. */
export const GET = (req: Request) => handle(req, async () => {
  const id = new URL(req.url).searchParams.get('id'); if (!id) return { voices: await voiceList() };
  const v = Object.hasOwn(SAYS, id) ? await store().get<Voice>('voices', id) : null; if (!v) throw new ApiError('e_generic', 404);
  const b = Buffer.from(v.data, 'base64'); const head = { 'content-type': v.type, 'accept-ranges': 'bytes', 'cache-control': 'public, max-age=31536000, immutable', 'x-content-type-options': 'nosniff' };
  const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') ?? ''); if (!m) return new Response(new Uint8Array(b), { headers: { ...head, 'content-length': String(b.length) } });
  const from = +m[1], to = Math.min(m[2] ? +m[2] : b.length - 1, b.length - 1); if (from > to) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${b.length}` } });
  return new Response(new Uint8Array(b.subarray(from, to + 1)), { status: 206, headers: { ...head, 'content-range': `bytes ${from}-${to}/${b.length}`, 'content-length': String(to - from + 1) } });
});
