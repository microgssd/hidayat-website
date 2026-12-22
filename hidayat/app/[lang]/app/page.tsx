import Head from '@/components/Head'; import GetApp from '@/components/GetApp'; import { langOf, meta, type LP } from '@/lib/page'; import { pick } from '@/lib/i18n'; import { S2 } from '@/content/strings2';
export const generateMetadata = meta('getApp');
export default async function Page({ params }: LP) { const { lang, t } = await langOf(params); return <><Head title={pick(S2.gaT, lang)} scene="prayer" icon="phone" /><GetApp lang={lang} brand={t('brand')} page /></>; }
