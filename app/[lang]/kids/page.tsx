import Head from '@/components/Head'; import Kids from '@/components/Kids'; import { langOf, meta, type LP } from '@/lib/page'; import { pick, DATA_KEY } from '@/lib/i18n'; import { KT, KID_DUAS } from '@/content/kids'; import duas from '@/content/duas-hadith.json'; import { stories } from '@/lib/stories';
export const generateMetadata = meta('kids'); export const revalidate = 3600;
export default async function Page({ params }: LP) {
  const { lang, t } = await langOf(params); const k = DATA_KEY[lang] as 'en';
  const list = KID_DUAS.map((d) => { const x = duas.find((y) => y.id === d.id)!; return { ar: x.ar, title: x.title[k], tr: lang === 'ar' ? '' : x[k], say: lang === 'bn' ? d.bn : lang === 'ar' || lang === 'ur' ? '' : d.ro }; });
  return <><Head title={t('kids')} intro={pick(KT.kIntro, lang)} scene="way-door" icon="flower" /><div className="wrap"><Kids duas={list} stories={(await stories()).map((s) => ({ slug: s.slug, scene: s.scene, name: pick(s.name, lang), hook: pick(s.hook, lang) }))} /></div></>;
}
