import Head from '@/components/Head'; import Zakat from '@/components/Zakat'; import { langOf, meta, type LP } from '@/lib/page';
export const generateMetadata = meta('zakat');
export default async function Page({ params }: LP) { const { t } = await langOf(params); return <><Head title={t('zakat')} angle={55} /><div className="wrap"><Zakat /></div></>; }
