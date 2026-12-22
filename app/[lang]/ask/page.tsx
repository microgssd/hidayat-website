import Head from '@/components/Head'; import Ask from '@/components/Ask'; import { langOf, meta, type LP } from '@/lib/page'; import { AI_ON } from '@/lib/site'; import { notFound } from 'next/navigation';
export const generateMetadata = meta('ask');
export default async function Page({ params }: LP) { if (!AI_ON) notFound(); const { t } = await langOf(params); return <><Head title={t('ask')} intro={t('askNote')} scene="duas" icon="quiz" /><div className="wrap"><Ask /></div></>; }
