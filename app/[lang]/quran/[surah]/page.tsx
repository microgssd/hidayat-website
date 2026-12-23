import Link from 'next/link'; import { notFound } from 'next/navigation';
import Head from '@/components/Head'; import Reader from '@/components/Reader';
import { surahs, ayahsOf, trans } from '@/lib/data'; import { langOf } from '@/lib/page';
type P = { params: Promise<{ lang: string; surah: string }> };
export const generateStaticParams = () => surahs().map((s) => ({ surah: String(s.n) }));
const find = (x: string) => (/^\d{1,3}$/.test(x) ? surahs()[+x - 1] : undefined);
export async function generateMetadata({ params }: P) { const s = find((await params).surah); return s ? { title: `${s.name} (${s.n})`, description: `${s.ar} ${s.en}` } : {}; }
export default async function Page({ params }: P) {
  const { lang, t } = await langOf(params); const s = find((await params).surah); if (!s) notFound(); const ar = lang === 'ar' || lang === 'ur'; const nm = (x: number) => (ar ? surahs()[x - 1].ar : surahs()[x - 1].name);
  return <><Head title={nm(s.n)} intro={`${lang === 'en' ? s.en + ', ' : ''}${t(s.place)}, ${t('ayahs', { n: s.count })}`} scene={s.place === "makkah" ? "umrah" : "seerah"} icon={s.place === "makkah" ? "kaaba" : "mosque"} /><div className="wrap reader">
    <Reader s={s.n} title={nm(s.n)} ayahs={ayahsOf(s.n).map((v) => ({ ar: v.ar, tr: trans(v, lang) }))} />
    <nav className="pn">{s.n > 1 ? <Link href={`/${lang}/quran/${s.n - 1}`} rel="prev"><span>{t('prev')}</span>{nm(s.n - 1)}</Link> : <span />}{s.n < 114 && <Link href={`/${lang}/quran/${s.n + 1}`} rel="next"><span>{t('next')}</span>{nm(s.n + 1)}</Link>}</nav></div></>;
}
