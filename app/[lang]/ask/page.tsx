import Head from '@/components/Head'; import Ask from '@/components/Ask'; import { langOf, meta, type LP } from '@/lib/page';
export const generateMetadata = meta('ask');
export default async function Page({ params }: LP) { const { t } = await langOf(params); return <><Head title={t('ask')} intro={t('askNote')} angle={56} /><div className="wrap"><Ask /></div></>; }
