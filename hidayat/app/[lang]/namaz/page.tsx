import Head from '@/components/Head'; import Companion from '@/components/Companion'; import { langOf, meta, type LP } from '@/lib/page'; import { ayahsOf, surahs, trans } from '@/lib/data'; import { pick } from '@/lib/i18n'; import { S2 } from '@/content/strings2'; import { SHORT } from '@/content/namaz';
export const generateMetadata = meta('namaz');
export default async function Page({ params }: LP) {
  const { lang, t } = await langOf(params); const quran: Record<string, [string, string]> = {}; const add = (s: number, a: number) => { const v = ayahsOf(s)[a - 1]; quran[`${s}:${a}`] = [v.ar, lang === 'ar' ? '' : trans(v, lang)]; };
  for (const s of [1, ...SHORT]) ayahsOf(s).forEach((_, i) => add(s, i + 1)); add(2, 255);
  const names = Object.fromEntries([1, 2, ...SHORT].map((n) => [n, lang === 'ar' || lang === 'ur' ? surahs()[n - 1].ar : surahs()[n - 1].name]));
  return <><Head title={t('namaz')} intro={pick(S2.nzIntro, lang)} scene="namaz" icon="salah" /><Companion quran={quran} names={names} /></>;
}
