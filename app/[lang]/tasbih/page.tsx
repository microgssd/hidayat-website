import Head from '@/components/Head'; import Tasbih from '@/components/Tasbih'; import { langOf, meta, type LP } from '@/lib/page';
export const generateMetadata = meta('tasbih');
export default async function Page({ params }: LP) { const { t } = await langOf(params); return <><Head title={t('tasbih')} angle={28} /><div className="wrap"><Tasbih /></div></>; }
