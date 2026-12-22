import { pick } from '@/lib/i18n';
import { DESC } from '@/content/extra';
import Head from '@/components/Head'; import SurahList from '@/components/SurahList';
import { surahs, juzStarts } from '@/lib/data'; import { langOf, meta, type LP } from '@/lib/page';
export const generateMetadata = meta('quran');
export default async function Page({ params }: LP) { const { t, lang } = await langOf(params); return <><Head title={t('quran')} intro={pick(DESC.quran, lang)} scene="quran" icon="quran" /><div className="wrap"><SurahList list={surahs()} juz={juzStarts()} /></div></>; }
