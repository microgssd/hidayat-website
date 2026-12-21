import Link from 'next/link'; import Head from '@/components/Head'; import { langOf, meta, type LP } from '@/lib/page'; import { BOOKS_AR, hadithIndex, srcName, type HBook } from '@/lib/data'; import { DATA_KEY, num } from '@/lib/i18n'; import hadith from '@/content/hadith40.json';
export const generateMetadata = meta('hadith');
export default async function Page({ params }: LP) {
  const { lang, t } = await langOf(params);
  return <><Head title={t('hadith')} angle={45} /><div className="wrap"><section><h2>{t('hadithLib')}</h2><p>{t('hadithLibNote')}</p><ul className="lib">{(Object.keys(BOOKS_AR) as HBook[]).map((b) => <li key={b}><Link href={`/${lang}/hadith/${b}/${hadithIndex(b).find((x) => x[0] > 0)![0]}`}><b lang="ar" dir="rtl">{srcName(b, 'ar')}</b><span>{srcName(b, 'en')}</span><span>{num(hadithIndex(b).reduce((a, x) => a + x[2], 0), lang)}</span></Link></li>)}</ul></section>
    <section><h2>{t('hadithShort')}</h2><ol className="hlist">{hadith.map((h) => <li key={h.id} id={`h${h.id}`}><p className="arab" lang="ar" dir="rtl">{h.ar}</p>{lang !== 'ar' && <p className="tr">{h[DATA_KEY[lang] as 'en']}</p>}<span className="src">{srcName(h.book, lang)} {num(h.no, lang)}</span></li>)}</ol></section></div></>;
}
