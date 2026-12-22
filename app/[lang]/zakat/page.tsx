import { pick } from '@/lib/i18n';
import { DESC } from '@/content/extra';
import Head from '@/components/Head'; import Zakat from '@/components/Zakat'; import { langOf, meta, type LP } from '@/lib/page';
export const generateMetadata = meta('zakat');
export default async function Page({ params }: LP) { const { t, lang } = await langOf(params); return <><Head title={t('zakat')} intro={pick(DESC.zakat, lang)} scene="zakat" icon="zakat" /><div className="wrap"><Zakat /></div></>; }
