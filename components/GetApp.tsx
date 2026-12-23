import Scene from './Scene'; import { Medal } from './Ui'; import { AppButtons } from './AppNotice'; import { S2 } from '@/content/strings2'; import { pick, type Lang } from '@/lib/i18n';
const WHY: [string, 'ga1' | 'ga2' | 'ga3' | 'ga4'][] = [['prayer', 'ga1'], ['quran', 'ga2'], ['qibla', 'ga3'], ['key', 'ga4']];
/** What the mobile app adds, with the download buttons. On the home page and on its own page. */
export default function GetApp({ lang, brand, page }: { lang: Lang; brand: string; page?: boolean }) {
  return <section className="appb" id="app"><Scene n="prayer" /><div className="wrap app-in"><div>{!page && <><Medal n="phone" size={64} /><h2>{pick(S2.gaT, lang)}</h2></>}<p>{pick(S2.gaP, lang)}</p><ul className="why">{WHY.map(([i, k], j) => <li key={k}><Medal n={i} size={48} tone={j} /><div><b>{pick(S2[k], lang)}</b><span>{pick(S2[`${k}T`], lang)}</span></div></li>)}</ul><AppButtons /></div>
    <div className="phone" aria-hidden="true"><Scene n="prayer" /><span className="ph-t">{brand}</span><span className="ph-n"><Medal n="prayer" size={34} /><span><b>{pick(S2.ga1, lang)}</b></span></span><span className="ph-g">{['quran', 'prayer', 'salah', 'duas', 'tasbih', 'flower'].map((i, j) => <Medal key={i} n={i} size={44} tone={j} />)}</span></div></div></section>;
}
