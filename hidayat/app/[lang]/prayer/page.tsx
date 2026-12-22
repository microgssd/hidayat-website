import { pick } from '@/lib/i18n';
import { DESC } from '@/content/extra';
import Head from '@/components/Head'; import PrayerTool from '@/components/PrayerTool'; import { langOf, meta, type LP } from '@/lib/page';
export const generateMetadata = meta('prayer');
export default async function Page({ params }: LP) { const { t, lang } = await langOf(params); return <><Head title={t('prayer')} intro={pick(DESC.prayer, lang)} scene="prayer" icon="prayer" /><div className="wrap"><PrayerTool /></div></>; }
