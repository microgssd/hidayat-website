import Link from 'next/link'; import { notFound } from 'next/navigation'; import Head from '@/components/Head'; import Pay from '@/components/Pay'; import { langOf } from '@/lib/page'; import { BOOKS } from '@/content/books'; import { ayahsOf, surahs, trans } from '@/lib/data'; import { currentUser, canRead } from '@/lib/auth'; import { arNum, num, pick, isLang } from '@/lib/i18n';
type P = { params: Promise<{ lang: string; slug: string }> };
export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }: P) { const { lang, slug } = await params; const b = BOOKS.find((x) => x.slug === slug); return b && isLang(lang) ? { title: pick(b.title, lang), description: pick(b.blurb, lang) } : {}; }
/** Locked chapters are left out on the server, so their text never reaches a visitor who has not bought the book. */
export default async function Page({ params }: P) {
  const { lang, t } = await langOf(params); const { slug } = await params; const b = BOOKS.find((x) => x.slug === slug); if (!b) notFound(); const u = await currentUser(), open = canRead(u, slug);
  return <><Head title={pick(b.title, lang)} intro={pick(b.blurb, lang)} angle={64} /><div className="wrap bookr">{!open && <div className="buy"><Pay item={`book:${slug}`} label={t('buy', { n: b.price })} /><Link className="btn line" href={`/${lang}/membership`}>{t('membership')}</Link><p>{t('inAll')}</p></div>}
    <ol className="toc">{b.chapters.map((c, i) => <li key={i}><a href={`#c${i + 1}`}>{num(i + 1, lang)}. {pick(c.title, lang)}</a></li>)}</ol>
    {b.chapters.map((c, i) => { const free = open || i === 0; const v = c.ayah && ayahsOf(c.ayah[0])[c.ayah[1] - 1]; return <section key={i} id={`c${i + 1}`}><h2>{num(i + 1, lang)}. {pick(c.title, lang)}</h2>{free ? <>{v && <blockquote><p className="quran" lang="ar" dir="rtl">{v.ar} <span className="end">{'\u06dd' + arNum(c.ayah![1])}</span></p>{lang !== 'ar' && <p className="tr">{trans(v, lang)}</p>}<Link className="src" href={`/${lang}/quran/${c.ayah![0]}/${c.ayah![1]}`}>{surahs()[c.ayah![0] - 1].name} {num(c.ayah!.join(':'), lang)}</Link></blockquote>}{c.paras.map((p, j) => <p key={j}>{pick(p, lang)}</p>)}</> : <p className="lock">{t('locked')}</p>}</section>; })}
    {open && u && <p className="note">{u.name}, {u.email}</p>}</div></>;
}
