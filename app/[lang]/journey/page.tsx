import Head from '@/components/Head'; import Journey from '@/components/Journey'; import { langOf, meta, type LP } from '@/lib/page'; import { surahs } from '@/lib/data';
export const generateMetadata = meta('journey');
export default async function Page({ params }: LP) { const { t, lang } = await langOf(params); return <><Head title={t('journey')} angle={60} /><div className="wrap"><Journey names={surahs().map((s) => (lang === 'ar' || lang === 'ur' ? s.ar : s.name))} /></div></>; }
