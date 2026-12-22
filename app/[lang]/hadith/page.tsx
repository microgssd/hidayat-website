import { pick } from '@/lib/i18n';
import { DESC } from '@/content/extra';
import Link from 'next/link'; import Copy from '@/components/Copy'; import { Title, Medal } from '@/components/Ui'; import Head from '@/components/Head'; import { langOf, meta, type LP } from '@/lib/page'; import { BOOKS_AR, hadithIndex, srcName, type HBook } from '@/lib/data'; import { DATA_KEY, num } from '@/lib/i18n'; import hadith from '@/content/hadith40.json';
export const generateMetadata = meta('hadith');
export default async function Page({ params }: LP) {
  const { lang, t } = await langOf(params);
  return <><Head title={t('hadith')} intro={pick(DESC.hadith, lang)} scene="hadith" icon="hadith" /><div className="wrap"><section><Title icon="shop" sub={t('hadithLibNote')}>{t('hadithLib')}</Title><ul className="lib">{(Object.keys(BOOKS_AR) as HBook[]).map((b, i) => <li key={b}><Link className="orn" href={`/${lang}/hadith/${b}/${hadithIndex(b).find((x) => x[0] > 0)![0]}`}><Medal n="hadith" size={56} tone={i} /><b lang="ar" dir="rtl">{srcName(b, 'ar')}</b><span>{srcName(b, 'en')}</span><span>{num(hadithIndex(b).reduce((a, x) => a + x[2], 0), lang)}</span></Link></li>)}</ul></section>
    <section><Title icon="hadith" tone={1} sub={pick(DESC.hadith, lang)}>{t('hadithShort')}</Title><ol className="hcards">{hadith.map((h) => <li key={h.id} id={`h${h.id}`} className="orn"><span className="rub">{num(h.id, lang)}</span><p className="arab" lang="ar" dir="rtl">{h.ar}</p>{lang !== 'ar' && <p className="tr">{h[DATA_KEY[lang] as 'en']}</p>}<div className="acts"><span className="chip">{srcName(h.book, lang)} {num(h.no, lang)}</span><Copy text={`${h.ar}\n\n${lang === 'ar' ? '' : h[DATA_KEY[lang] as 'en']}\n(${srcName(h.book, 'en')} ${h.no})`} /></div></li>)}</ol></section></div></>;
}
