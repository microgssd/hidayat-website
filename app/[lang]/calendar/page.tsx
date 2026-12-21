import Head from '@/components/Head'; import CalendarTool from '@/components/CalendarTool'; import { langOf, meta, type LP } from '@/lib/page';
export const generateMetadata = meta('calendar');
export default async function Page({ params }: LP) { const { t } = await langOf(params); return <><Head title={t('calendar')} angle={42} /><div className="wrap"><CalendarTool /></div></>; }
