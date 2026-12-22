import { pick } from '@/lib/i18n';
import { DESC } from '@/content/extra';
import Head from '@/components/Head'; import CalendarTool from '@/components/CalendarTool'; import { langOf, meta, type LP } from '@/lib/page';
export const generateMetadata = meta('calendar');
export default async function Page({ params }: LP) { const { t, lang } = await langOf(params); return <><Head title={t('calendar')} intro={pick(DESC.calendar, lang)} scene="calendar" icon="calendar" /><div className="wrap"><CalendarTool /></div></>; }
