import Link from 'next/link'; import { notFound } from 'next/navigation'; import Head from '@/components/Head'; import { langOf } from '@/lib/page'; import { hadithIndex, hadithSection, isHBook, srcName } from '@/lib/data'; import { num } from '@/lib/i18n'; import Jump from '@/components/Jump';
type P = { params: Promise<{ lang: string; book: string; section: string }> };
export const revalidate = false; export const generateStaticParams = () => [];
async function get(params: P['params']) { const { book, section } = await params; if (!isHBook(book) || !/^\d{1,3}$/.test(section)) notFound(); const ix = hadithIndex(book), i = ix.findIndex((x) => x[0] === +section); if (i < 0) notFound(); return { book, ix, i }; }
export async function generateMetadata({ params }: P) { const { book, ix, i } = await get(params); return { title: `${srcName(book, 'en')}: ${ix[i][1] || ix[i][0]}` }; }
export default async function Page({ params }: P) {
  const { lang, t } = await langOf(params); const { book, ix, i } = await get(params); const label = (x: [number, string, number]) => (x[0] ? `${num(x[0], lang)}. ${x[1]}` : x[1] || '…'); const to = (j: number) => `/${lang}/hadith/${book}/${ix[j][0]}`;
  return <><Head title={srcName(book, lang)} intro={label(ix[i])} scene="hadith" icon="hadith" /><div className="wrap">{ix.length > 1 && <Jump label={t('chapter')} value={to(i)} options={ix.map((x, j) => [to(j), label(x)])} />}
    <ol className="hlist full">{hadithSection(book, ix[i][0]).map((h, j, all) => <li key={j} id={all.findIndex((x) => x[0] === h[0]) === j ? `h${h[0]}` : undefined}><span className="src">{num(h[0], lang)}</span><p className="arab" lang="ar" dir="rtl">{h[1]}</p></li>)}</ol>
    <nav className="pn">{i > 0 ? <Link href={to(i - 1)}><span>{t('prev')}</span>{label(ix[i - 1])}</Link> : <span />}{i < ix.length - 1 && <Link href={to(i + 1)}><span>{t('next')}</span>{label(ix[i + 1])}</Link>}</nav></div></>;
}
