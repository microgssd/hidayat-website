import Link from 'next/link'; import { notFound } from 'next/navigation'; import Head from '@/components/Head'; import { langOf } from '@/lib/page'; import { STORIES } from '@/content/stories'; import { surahs } from '@/lib/data'; import { num, pick, isLang } from '@/lib/i18n';
type P = { params: Promise<{ lang: string; slug: string }> };
export const dynamicParams = false; export const generateStaticParams = () => STORIES.map((g) => ({ slug: g.slug }));
export async function generateMetadata({ params }: P) { const { lang, slug } = await params; const g = STORIES.find((x) => x.slug === slug); return g && isLang(lang) ? { title: pick(g.name, lang), description: pick(g.hook, lang) } : {}; }
export default async function Page({ params }: P) {
  const { lang, t } = await langOf(params); const { slug } = await params; const i = STORIES.findIndex((x) => x.slug === slug); const s = STORIES[i]; if (!s) notFound(); const nx = STORIES[(i + 1) % STORIES.length]; const ar = lang === 'ar' || lang === 'ur';
  return <><Head title={pick(s.name, lang)} intro={s.slug === 'kahf' ? undefined : t('peace')} angle={[67.5, 30, 58, 45, 72, 38, 52, 62, 25, 48][i]} /><div className="wrap story"><h2>{pick(s.hook, lang)}</h2>{s.paras.map((p, j) => <p key={j}>{pick(p, lang)}</p>)}
    <h3>{t('readIn')}</h3><ul className="refs">{s.refs.map(([a, b, c]) => <li key={`${a}${b}`}><Link href={`/${lang}/quran/${a}#a${b}`}>{ar ? surahs()[a - 1].ar : surahs()[a - 1].name} {num(`${a}:${b}`, lang)}–{num(c, lang)}</Link></li>)}</ul>
    <nav className="pn"><span /><Link href={`/${lang}/stories/${nx.slug}`}><span>{t('next')}</span>{pick(nx.name, lang)}</Link></nav></div></>;
}
