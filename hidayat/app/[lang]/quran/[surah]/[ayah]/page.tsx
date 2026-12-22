import Link from 'next/link'; import { notFound } from 'next/navigation';
import Copy from '@/components/Copy'; import Head from '@/components/Head'; import { PlayAyah } from '@/components/HomeBits';
import { surahs, ayahsOf, trans } from '@/lib/data'; import { langOf } from '@/lib/page'; import { LANGS, LANG_NAME, HTML_LANG, dirOf, arNum } from '@/lib/i18n';
type P = { params: Promise<{ lang: string; surah: string; ayah: string }> };
export const revalidate = false; export const generateStaticParams = () => [];
async function get(params: P['params']) { const p = await params; if (!/^\d{1,3}$/.test(p.surah) || !/^\d{1,3}$/.test(p.ayah)) notFound(); const s = surahs()[+p.surah - 1]; const v = s && ayahsOf(s.n)[+p.ayah - 1]; if (!v) notFound(); return { s, a: +p.ayah, v }; }
export async function generateMetadata({ params }: P) { const { lang } = await langOf(params); const { s, a, v } = await get(params); return { title: `${s.name} ${s.n}:${a}`, description: trans(v, lang).slice(0, 180) }; }
export default async function Page({ params }: P) {
  const { lang, t } = await langOf(params); const { s, a, v } = await get(params); const ar = lang === 'ar' || lang === 'ur';
  return <><Head title={`${ar ? s.ar : s.name} ${s.n}:${a}`} scene="quran" icon="quran" /><div className="wrap one"><div className="orn paper"><p className="quran big" lang="ar" dir="rtl">{v.ar} <span className="end">{'\u06dd' + arNum(a)}</span></p><p className="tr lead">{trans(v, lang)}</p>
    <div className="acts"><PlayAyah s={s.n} a={a} title={ar ? s.ar : s.name} /><Copy text={`${v.ar}\n\n${trans(v, lang)}\n(${s.name} ${s.n}:${a})`} /><Link className="chip" href={`/${lang}/quran/${s.n}#a${a}`}>{t('readIn')}</Link></div></div>
    <h2>{t('otherLangs')}</h2>{LANGS.filter((l) => l !== lang).map((l) => <div key={l} className="ol" lang={HTML_LANG[l]} dir={dirOf(l)}><b>{LANG_NAME[l]}</b><p>{trans(v, l)}</p></div>)}
    <nav className="pn">{a > 1 ? <Link href={`/${lang}/quran/${s.n}/${a - 1}`}><span>{t('prev')}</span>{s.n}:{a - 1}</Link> : <span />}{a < s.count && <Link href={`/${lang}/quran/${s.n}/${a + 1}`}><span>{t('next')}</span>{s.n}:{a + 1}</Link>}</nav></div></>;
}
