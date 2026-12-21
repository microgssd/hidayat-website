import Head from '@/components/Head'; import { langOf, meta, type LP } from '@/lib/page'; import { PRIVACY } from '@/content/pages'; import { pick } from '@/lib/i18n';
export const generateMetadata = meta('privacy');
export default async function Page({ params }: LP) { const { t, lang } = await langOf(params); return <><Head title={t('privacy')} angle={33} /><div className="wrap story">{PRIVACY.map((p, i) => <p key={i}>{pick(p, lang)}</p>)}</div></>; }
