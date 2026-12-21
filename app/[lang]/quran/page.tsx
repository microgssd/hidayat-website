import Head from '@/components/Head'; import SurahList from '@/components/SurahList';
import { surahs, juzStarts } from '@/lib/data'; import { langOf, meta, type LP } from '@/lib/page';
export const generateMetadata = meta('quran');
export default async function Page({ params }: LP) { const { t } = await langOf(params); return <><Head title={t('quran')} angle={67.5} /><div className="wrap"><SurahList list={surahs()} juz={juzStarts()} /></div></>; }
