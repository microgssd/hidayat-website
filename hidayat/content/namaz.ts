import type { T6 } from '../lib/i18n'; import { SAY_RAW, SURAH_RAW, HOW_RAW, MISSED_RAW } from './namaz-raw';
/**
 * The Namaz Companion: puts together one whole prayer, step by step, for the person praying it.
 * hidayat_app/lib/namaz.dart holds the same rules; its test compares both, so change them together.
 */
export type School = 'h' | 's' | 'b'; export type Who = 'm' | 'w';
export type Unit = { id: string; prayer: string; kind: 'fard' | 'sunnah' | 'witr' | 'nafl'; n: number; place: 'before' | 'after' | '-' };
export type Pos = 'stand' | 'raise' | 'ruku' | 'sujud' | 'sit' | 'final' | 'right' | 'left';
/** Something said: a text by name and how many times, or a stretch of Quran. */
export type Say = { t: string; n?: number } | { q: [number, number, number] };
export type Step = { r: number; pos: Pos; how: string; say: Say[]; voice?: 'aloud' | 'quiet' };
export type Choice = { school: School; who: Who; unit: string; imam: boolean; travel: boolean; surahs: number[] };
export type SayText = { book: string; no: number; ar: string; ro: string; bn: string; mean: T6 };
const five = (s: string, w: string) => { const p = s.split('|').map((x) => x.trim()); if (p.length !== 6 || p.some((x) => !x)) throw new Error(`namaz: not six languages at ${w}`); return p as T6; };
export const SAYS: Record<string, SayText> = Object.fromEntries(SAY_RAW.trim().split(/\n(?=# )/).map((b) => { const [h, a, r, n, m] = b.split('\n'); const [id, book, no] = h.slice(2).split('|').map((x) => x.trim()); if (!m) throw new Error(id); return [id, { book: book === '-' ? '' : book, no: +no, ar: a.slice(2), ro: r.slice(2), bn: n.slice(2), mean: five(m.slice(2), id) }]; }));
export const HOW: Record<string, T6> = Object.fromEntries(HOW_RAW.trim().split('\n').map((l) => { const i = l.indexOf('|'); return [l.slice(0, i), five(l.slice(i + 1), l.slice(0, i))]; }));
/** Pronunciation by "surah:ayah": [English letters, Bengali letters]. */
export const SOUND: Record<string, [string, string]> = Object.fromEntries(SURAH_RAW.trim().split('\n').map((l) => { const [k, a, b] = l.split('|'); return [k, [a, b]]; }));
const ms = MISSED_RAW.trim().split('\n'); export const MISSED: { t: T6; text: T6 }[] = Array.from({ length: ms.length / 2 }, (_, i) => ({ t: five(ms[i * 2], `missed ${i}`), text: five(ms[i * 2 + 1], `missed ${i}`) }));
export const SHORT = [97, 103, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114]; const LEN: Record<number, number> = { 97: 5, 103: 3, 105: 5, 106: 4, 107: 7, 108: 3, 109: 6, 110: 3, 111: 5, 112: 4, 113: 5, 114: 6 };
export const FIRST_SURAHS = [109, 112, 113, 114];
const U = (id: string, prayer: string, kind: Unit['kind'], n: number, place: Unit['place'] = '-'): Unit => ({ id, prayer, kind, n, place });
export function units(s: School): Unit[] {
  const h = s === 'h';
  return [U('fajr-s', 'fajr', 'sunnah', 2, 'before'), U('fajr-f', 'fajr', 'fard', 2), U('dhuhr-s', 'dhuhr', 'sunnah', h ? 4 : 2, 'before'), U('dhuhr-f', 'dhuhr', 'fard', 4), U('dhuhr-a', 'dhuhr', 'sunnah', 2, 'after'), U('asr-f', 'asr', 'fard', 4), U('maghrib-f', 'maghrib', 'fard', 3), U('maghrib-a', 'maghrib', 'sunnah', 2, 'after'), U('isha-f', 'isha', 'fard', 4), U('isha-a', 'isha', 'sunnah', 2, 'after'), U('witr', 'isha', 'witr', h ? 3 : 1),
    ...(h ? [U('jumuah-s', 'jumuah', 'sunnah', 4, 'before')] : []), U('jumuah-f', 'jumuah', 'fard', 2), U('jumuah-a', 'jumuah', 'sunnah', h ? 4 : 2, 'after'), U('nafl', 'nafl', 'nafl', 2)];
}
const LOUD: Record<string, number> = { fajr: 2, maghrib: 2, isha: 2, jumuah: 2 };
/** The instruction written for this school and person, or the general one. */
export const howKey = (k: string, s: School, w: Who) => [`${k}_${s}${w}`, `${k}_${s}`, k].find((x) => x in HOW)!;
export function build(c: Choice): { unit: Unit; rakahs: number; steps: Step[] } {
  const s = c.school, unit = units(s).find((u) => u.id === c.unit) ?? units(s)[1], fard = unit.kind === 'fard';
  const imam = fard && (c.imam || unit.prayer === 'jumuah'), short = fard && c.travel && !imam && unit.n === 4, R = short ? 2 : unit.n;
  const out: Step[] = [], T = (t: string, n?: number): Say => (n ? { t, n } : { t }); const add = (r: number, pos: Pos, k: string, say: Say[], voice?: Step['voice']) => out.push({ r, pos, how: howKey(k, s, c.who), say, ...(voice ? { voice } : {}) });
  const tash = s === 's' ? 'tashahhudS' : 'tashahhud';
  add(1, 'stand', 'niyyah', []); add(1, 'raise', 'open', [T('takbir')]); add(1, 'stand', 'fold', [T(s === 's' ? 'wajjahtu' : 'sana')]);
  for (let r = 1; r <= R; r++) {
    const loud = fard && r <= (LOUD[unit.prayer] ?? 0), voice = imam ? undefined : loud ? 'aloud' : 'quiet', extra = !fard || r <= 2;
    if (r > 1) add(r, 'stand', r === 3 ? 'upSit' : 'up', [T('takbir')]);
    const open: Say[] = r === 1 || s === 's' ? [T('taawwudh')] : [], fat: Say[] = [...open, { q: [1, 1, 7] }, T('ameen')], sn = c.surahs[r - 1] ?? FIRST_SURAHS[r - 1], su: Say = { q: [sn, 1, LEN[sn]] };
    if (!imam) { add(r, 'stand', 'fatiha', fat, voice); if (extra) add(r, 'stand', 'surah', [su], voice); }
    else if (s === 's') { add(r, 'stand', 'fatihaI', fat); if (extra) loud ? add(r, 'stand', 'listen', []) : add(r, 'stand', 'surah', [su], 'quiet'); }
    else if (loud) add(r, 'stand', 'listen', [T('ameen')]);
    else if (s === 'h') add(r, 'stand', 'silent', []);
    else { add(r, 'stand', 'fatiha', fat, 'quiet'); if (extra) add(r, 'stand', 'surah', [su], 'quiet'); }
    if (s === 'h' && unit.kind === 'witr' && r === R) add(r, 'raise', 'qunootH', [T('takbir'), T('qunootH')]);
    add(r, 'ruku', 'ruku', [T('takbir'), T('ruku', 3)]);
    add(r, 'stand', 'rise', imam && s !== 's' ? [T('tahmid')] : [T('tasmi'), T('tahmid')]);
    if (r === R && ((s === 's' && unit.id === 'fajr-f') || (s === 'b' && unit.kind === 'witr'))) imam ? add(r, 'raise', 'qunootI', [T('ameen')]) : add(r, 'raise', 'qunoot', [T('qunoot')]);
    add(r, 'sujud', 'sujud', [T('takbir'), T('sujud', 3)]); add(r, 'sit', 'between', [T('takbir'), T('rabbighfir')]); add(r, 'sujud', 'sujud2', [T('takbir'), T('sujud', 3)]);
    if (r === 2 && R > 2) add(r, 'sit', 'sit', [T('takbir'), T(tash)]);
  }
  const tw = s === 's' || (s === 'b' && R > 2); add(R, tw ? 'final' : 'sit', tw ? 'finalT' : 'final', [T('takbir'), T(tash), T('salawat'), T('dua')]);
  add(R, 'right', 'right', [T('salam')]); add(R, 'left', 'left', [T('salam')]);
  if (fard) add(0, 'sit', 'after', [T('istighfar', 3), T('antas'), { q: [2, 255, 255] }, T('subhan', 33), T('hamd', 33), T('takbir', 33), T('tahlil')]);
  return { unit, rakahs: R, steps: out };
}
