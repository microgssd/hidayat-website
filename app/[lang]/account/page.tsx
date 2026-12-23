import Head from '@/components/Head'; import Account from '@/components/Account'; import { langOf, meta, type LP } from '@/lib/page'; import { BOOKS } from '@/content/books'; import { pick } from '@/lib/i18n';
export const generateMetadata = meta('account');
export default async function Page({ params }: LP) { const { t, lang } = await langOf(params); return <><Head title={t('account')} scene="journey" icon="key" /><div className="wrap"><Account books={BOOKS.map((b) => ({ slug: b.slug, title: pick(b.title, lang) }))} /></div></>; }
