import Link from 'next/link'; import Head from '@/components/Head'; import { langOf, meta } from '@/lib/page'; import { search } from '@/lib/search'; import { toSource } from '@/lib/ask'; import { surahs } from '@/lib/data';
type P = { params: Promise<{ lang: string }>; searchParams: Promise<{ q?: string | string[] }> };
export const generateMetadata = meta('searchQuran');
export default async function Page({ params, searchParams }: P) {
  const { lang, t } = await langOf(params); const raw = (await searchParams).q; const q = (Array.isArray(raw) ? raw[0] : raw ?? '').trim().slice(0, 200);
  const ref = q.match(/^(\d{1,3})\s*[:.\s]\s*(\d{1,3})$/); const s = ref && surahs()[+ref[1] - 1];
  const res = s && +ref![2] >= 1 && +ref![2] <= s.count ? [toSource({ kind: 'q', s: s.n, a: +ref![2], score: 1 }, lang)] : q ? search(q, 400).filter((h) => h.kind === 'q').slice(0, 40).map((h) => toSource(h, lang)) : [];
  return <><Head title={t('searchQuran')} scene="quran" icon="quran" /><div className="wrap"><form className="askbox" action={`/${lang}/search`}><input type="search" name="q" defaultValue={q} maxLength={200} aria-label={t('searchQuran')} placeholder="2:255" /><button className="btn">{t('search')}</button></form>
    {q && <p className="count">{res.length ? t('results', { n: res.length }) : t('noMatch')}</p>}<ol className="hits">{res.map((r) => <li key={r.id}><Link href={r.href}><b>{r.label}</b><span className="quran" lang="ar" dir="rtl">{r.ar}</span><span className="tr">{r.text}</span></Link></li>)}</ol></div></>;
}
