import { handle } from '@/lib/api'; import { getSettings } from '@/lib/settings'; import { currencyOf } from '@/lib/money';
export const dynamic = 'force-dynamic';
/** Which currency to show first. The country comes from the host (Vercel or Cloudflare) for this one request; it is not saved. */
export const GET = (req: Request) => handle(req, async () => { const c = (req.headers.get('x-vercel-ip-country') ?? req.headers.get('cf-ipcountry') ?? '').toUpperCase(); return { currency: /^[A-Z]{2}$/.test(c) && c !== 'XX' ? currencyOf(c) : null, abroad: (await getSettings()).giftsAbroad }; });
