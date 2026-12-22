import Head from '@/components/Head'; import { langOf, meta, type LP } from '@/lib/page'; import { SOURCES } from '@/content/pages'; import { pick } from '@/lib/i18n';
export const generateMetadata = meta('sources');
export default async function Page({ params }: LP) { const { t, lang } = await langOf(params); return <><Head title={t('sources')} scene="hadith" icon="hadith" /><div className="wrap"><ul className="lines">{SOURCES.map((s) => <li key={s.name}><a href={s.url} rel="noopener"><b dir="ltr">{s.name}</b><span>{pick(s.text, lang)}</span></a></li>)}</ul></div></>; }
