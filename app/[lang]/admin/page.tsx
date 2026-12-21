import { notFound } from 'next/navigation'; import Head from '@/components/Head'; import Admin from '@/components/Admin'; import { langOf, meta, type LP } from '@/lib/page'; import { currentUser } from '@/lib/auth';
export const dynamic = 'force-dynamic'; export const generateMetadata = meta('admin');
export default async function Page({ params }: LP) { const { t } = await langOf(params); if (!(await currentUser())?.admin) notFound(); return <><Head title={t('admin')} angle={67.5} /><div className="wrap"><Admin /></div></>; }
