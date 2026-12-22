import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import type { Lang } from './i18n';
import { DATA_KEY } from './i18n';
export type Surah = { n: number; name: string; en: string; ar: string; place: 'makkah' | 'madinah'; count: number; page: number };
export type Ayah = { ar: string; en: string; ur: string; ru: string; bn: string; mu: string; fr: string };
const root = path.join(process.cwd(), 'data');
const cache = new Map<string, unknown>();
function load<T>(rel: string): T {
  if (!cache.has(rel)) cache.set(rel, JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8')));
  return cache.get(rel) as T;
}
export const surahs = () => load<Surah[]>('surahs.json');
export const juzStarts = () => load<[number, number][]>('juz.json');
export const ayahsOf = (s: number) => load<Ayah[]>(`quran/${s}.json`);
export const BOOKS_AR = { bukhari: 'Sahih al-Bukhari', muslim: 'Sahih Muslim', nawawi: 'An-Nawawi 40', qudsi: 'Hadith Qudsi 40' } as const;
export type HBook = keyof typeof BOOKS_AR;
export const isHBook = (x: string): x is HBook => Object.hasOwn(BOOKS_AR, x);
export const hadithIndex = (b: HBook) => load<[number, string, number][]>(`hadith/${b}/index.json`);
export const hadithSection = (b: HBook, k: number) => load<[number, string][]>(`hadith/${b}/${k}.json`);
/** Translation shown under an ayah. Arabic readers get the short Muyassar explanation. */
export function trans(a: Ayah, l: Lang) {
  if (l === 'ar') return a.mu;
  const t = a[DATA_KEY[l] as 'en'];
  // The Bengali edition carries footnote markers whose notes are not part of this data set; they are hidden, the words are untouched.
  return l === 'bn' ? cleanBn(t) : t;
}
export const cleanBn = (t: string) => t.replace(/\s*\[[০-৯]+\]\s*/g, ' ').replace(/ ([,।;?!])/g, '$1').trim();
export const HADITH_SOURCE: Record<string, [string, string]> = {
  bukhari: ['Sahih al-Bukhari', 'صحيح البخاري'], muslim: ['Sahih Muslim', 'صحيح مسلم'], tirmidhi: ['Jami at-Tirmidhi', 'جامع الترمذي'],
  abudawud: ['Sunan Abi Dawud', 'سنن أبي داود'], ibnmajah: ['Sunan Ibn Majah', 'سنن ابن ماجه'], nasai: ["Sunan an-Nasa'i", 'سنن النسائي'],
  nawawi: ['An-Nawawi’s Forty', 'الأربعون النووية'], qudsi: ['Forty Hadith Qudsi', 'الأربعون القدسية'],
};
export const srcName = (b: string, l: Lang) => HADITH_SOURCE[b][l === 'ar' || l === 'ur' ? 1 : 0];

/** Section of the hadith library that holds this number. */
const places = new Map<string, number>();
export function hadithPlace(b: 'bukhari' | 'muslim', n: number) {
  if (!places.size) for (const c of ['bukhari', 'muslim'] as const) for (const [k] of hadithIndex(c)) for (const [no] of hadithSection(c, k)) if (!places.has(`${c}${no}`)) places.set(`${c}${no}`, k);
  const at = places.get(`${b}${n}`); if (at === undefined) throw new Error(`No hadith ${b} ${n}`); return at;
}
