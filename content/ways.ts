import type { T6 } from '../lib/i18n'; import { WAYS_1 } from './ways-1'; import { WAYS_2 } from './ways-2'; import { WAYS_3 } from './ways-3';
/**
 * Habits, occasions and rituals. Raw lines: `#` slug | kind | icon | picture | the ayah it rests on | hadith (b Bukhari, m Muslim) | duas
 * N name, H short line, P opening passage, S one thing to do, W good to know. Languages: English | Urdu | Roman Urdu | Bengali | Arabic | French.
 */
export type WayKind = 'habit' | 'occasion' | 'ritual';
export type Way = { slug: string; kind: WayKind; icon: string; scene: string; ayah: [number, number]; hadith: ['bukhari' | 'muslim', number][]; duas: string[]; name: T6; hook: T6; para: T6; steps: T6[]; know: T6 };
const list = (s: string) => s.split(',').map((x) => x.trim()).filter(Boolean);
const parse = (raw: string): Way[] => raw.trim().split(/\n(?=# )/).map((b) => {
  const [head, ...lines] = b.split('\n'), [slug, kind, icon, scene, ay, hd, du = ''] = head.slice(2).split('|').map((x) => x.trim());
  const of = (k: string) => lines.filter((l) => l.startsWith(k + ' ')).map((l) => { const p = l.slice(2).split('|').map((x) => x.trim()); if (p.length !== 6 || p.some((x) => !x)) throw new Error(`ways: ${slug}: ${l.slice(0, 50)}`); return p as T6; });
  return { slug, kind: kind as WayKind, icon, scene, ayah: ay.split(':').map(Number) as [number, number], hadith: list(hd).map((x) => [x[0] === 'b' ? 'bukhari' : 'muslim', +x.slice(1)]), duas: list(du), name: of('N')[0], hook: of('H')[0], para: of('P')[0], steps: of('S'), know: of('W')[0] };
});
export const WAYS = [...parse(WAYS_1), ...parse(WAYS_2), ...parse(WAYS_3)];
export const WAY_PATH: Record<WayKind, 'habits' | 'occasions' | 'rituals'> = { habit: 'habits', occasion: 'occasions', ritual: 'rituals' };
