import Head from '@/components/Head'; import PrayerTool from '@/components/PrayerTool'; import { langOf, meta, type LP } from '@/lib/page';
export const generateMetadata = meta('prayer');
export default async function Page({ params }: LP) { const { t } = await langOf(params); return <><Head title={t('prayer')} angle={66} /><div className="wrap"><PrayerTool /></div></>; }
