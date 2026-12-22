import { DESC } from '@/content/extra';
import Head from '@/components/Head'; import Quiz from '@/components/Quiz'; import { langOf, meta, type LP } from '@/lib/page'; import { QUIZ } from '@/content/quiz'; import { pick } from '@/lib/i18n';
export const generateMetadata = meta('quiz');
export default async function Page({ params }: LP) { const { t, lang } = await langOf(params); return <><Head title={t('quiz')} intro={pick(DESC.quiz, lang)} scene="hadith" icon="quiz" /><div className="wrap"><Quiz items={QUIZ.map((x) => ({ q: pick(x.q, lang), o: x.o.map((o) => pick(o, lang)), ref: x.ref }))} /></div></>; }
