import { pick } from '@/lib/i18n';
import { DESC } from '@/content/extra';
import Head from '@/components/Head'; import Tasbih from '@/components/Tasbih'; import { langOf, meta, type LP } from '@/lib/page';
export const generateMetadata = meta('tasbih');
export default async function Page({ params }: LP) { const { t, lang } = await langOf(params); return <><Head title={t('tasbih')} intro={pick(DESC.tasbih, lang)} scene="tasbih" icon="tasbih" /><div className="wrap"><Tasbih /></div></>; }
