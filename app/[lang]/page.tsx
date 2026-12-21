import Link from 'next/link';
import Sky from '@/components/Sky';
import { langOf, daily, type LP } from '@/lib/page';
import { ayahsOf, surahs, trans, srcName } from '@/lib/data';
import { DATA_KEY, pick, arNum } from '@/lib/i18n';
import hadith from '@/content/hadith40.json';
import { NAMES } from '@/content/names'; import { GUIDES } from '@/content/guides'; import { STORIES } from '@/content/stories'; import { BOOKS } from '@/content/books'; import { DAILY } from '@/content/daily';
import { ContinueReading, Upcoming, AskBox, PlayAyah } from '@/components/HomeBits';
import Girih from '@/components/Girih'; import StoryDoor from '@/components/StoryDoor';
export const revalidate = 3600;
export default async function Home({ params }: LP) {
  const { lang, t } = await langOf(params); const [s, a] = DAILY[daily(DAILY.length)]; const v = ayahsOf(s)[a - 1], su = surahs()[s - 1]; const h = hadith[daily(hadith.length)], nm = NAMES[daily(NAMES.length)];
  const k = DATA_KEY[lang] as 'en';
  return <>
    <Sky />
    <section className="today wrap"><h2>{t('ayahToday')}</h2><p className="quran big" lang="ar" dir="rtl">{v.ar} <span className="end">{'\u06dd' + arNum(a)}</span></p>{<p className="tr">{trans(v, lang)}</p>}
      <div className="row"><Link href={`/${lang}/quran/${s}/${a}`}>{lang === 'ar' || lang === 'ur' ? su.ar : su.name} {s}:{a}</Link><PlayAyah s={s} a={a} title={su.name} /></div></section>
    <section className="pair wrap"><div className="hd"><h2>{t('hadithToday')}</h2><p className="arab" lang="ar" dir="rtl">{h.ar}</p>{lang !== 'ar' && <p className="tr">{h[k]}</p>}<Link href={`/${lang}/hadith`}>{srcName(h.book, lang)} {h.no}</Link></div>
      <Link href={`/${lang}/names#n${nm.n}`} className="nm"><h2>{t('nameToday')}</h2><span className="khatim"><span lang="ar" dir="rtl">{nm.ar}</span></span><b>{lang === 'ar' ? '' : nm.tr}</b>{lang !== 'ar' && <span>{nm[k]}</span>}</Link></section>
    <section className="read"><Girih angle={54} size={110} /><div className="wrap"><h2>{t('quran')}</h2><ContinueReading names={surahs().map((x) => (lang === 'ar' || lang === 'ur' ? x.ar : x.name))} />
      <div className="chips">{[1, 18, 32, 36, 55, 56, 67, 112].map((x) => <Link key={x} href={`/${lang}/quran/${x}`}>{lang === 'ar' || lang === 'ur' ? surahs()[x - 1].ar : surahs()[x - 1].name}</Link>)}<Link href={`/${lang}/quran`} className="allc">{t('all')}</Link></div></div></section>
    <section className="wrap askh"><h2>{t('ask')}</h2><p>{t('askHome')}</p><AskBox /></section>
    <section className="wrap"><div className="sh"><h2>{t('upcoming')}</h2><Link href={`/${lang}/calendar`}>{t('calendar')}</Link></div><Upcoming n={3} /></section>
    <section className="wrap"><div className="sh"><h2>{t('stories')}</h2><Link href={`/${lang}/stories`}>{t('all')}</Link></div><div className="doors">{STORIES.map((x, i) => <StoryDoor key={x.slug} i={i} href={`/${lang}/stories/${x.slug}`} name={pick(x.name, lang)} hook={pick(x.hook, lang)} />)}</div></section>
    <section className="wrap"><h2>{t('learnToday')}</h2><ul className="lines">{GUIDES.map((g) => <li key={g.slug}><Link href={`/${lang}/guides/${g.slug}`}><b>{pick(g.title, lang)}</b><span>{pick(g.intro, lang)}</span></Link></li>)}</ul></section>
    <section className="wrap"><div className="sh"><h2>{t('shop')}</h2><Link href={`/${lang}/membership`}>{t('membership')}</Link></div><div className="books">{BOOKS.map((b, i) => <Link key={b.slug} href={`/${lang}/shop/${b.slug}`} className="book"><span className={`cover c${i}`}><Girih angle={i ? 58 : 70} size={64} /><b>{pick(b.title, lang)}</b></span><span><b>{pick(b.title, lang)}</b><span>{pick(b.blurb, lang)}</span></span></Link>)}</div></section>
    <p className="wrap soon">{t('appSoon')}</p>
  </>;
}
