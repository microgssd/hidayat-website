import 'server-only';
import { notFound } from 'next/navigation';
import { isLang, makeT, type Lang, type UIKey } from './i18n';
export type LP = { params: Promise<{ lang: string }> };
export async function langOf(params: Promise<{ lang: string }>) { const { lang } = await params; if (!isLang(lang)) notFound(); return { lang: lang as Lang, t: makeT(lang) }; }
export const meta = (k: UIKey) => async ({ params }: LP) => ({ title: (await langOf(params)).t(k) });
/** Same choice for everyone on the same date, moving on at midnight UTC. */
export const daily = (len: number, step = 1) => (Math.floor(Date.now() / 864e5) * step) % len;
