import Link from 'next/link'; import { DESC, X } from '@/content/extra'; import { ADAB_TITLE } from '@/content/adab'; import { S2 } from '@/content/strings2';
import Head from '@/components/Head'; import StoryDoor from '@/components/StoryDoor'; import { ReadCount } from '@/components/StoryBits'; import { Title } from '@/components/Ui'; import { langOf, meta, type LP } from '@/lib/page'; import { stories } from '@/lib/stories'; import { pick } from '@/lib/i18n';
export const generateMetadata = meta('stories');
export default async function Page({ params }: LP) {
  const { lang, t } = await langOf(params); const all = await stories();
  const grid = (k: string) => <div className="doors grid">{all.filter((x) => x.kind === k).map((x) => <StoryDoor key={x.slug} slug={x.slug} scene={x.scene} href={`/${lang}/stories/${x.slug}`} name={pick(x.name, lang)} hook={pick(x.hook, lang)} />)}</div>;
  return <><Head title={pick(S2.storiesAll, lang)} intro={pick(DESC.stories, lang)} scene="nuh" icon="stories" /><div className="wrap"><ReadCount slugs={all.map((x) => x.slug)} /><Title icon="stories">{t('stories')}</Title>{grid('p')}</div><div className="wrap"><Title icon="quran" tone={1}>{pick(S2.others, lang)}</Title>{grid('q')}</div><p className="wrap note pic-n">{pick(X.noFigures, lang)} <Link href={`/${lang}/privacy#adab`}>{pick(ADAB_TITLE, lang)}</Link></p></>;
}
