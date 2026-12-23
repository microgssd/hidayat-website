import type { T6 } from '../lib/i18n';
import { STORIES } from './stories'; import { MORE } from './lessons'; import { NEW_1 } from './stories-new-1'; import { NEW_2 } from './stories-new-2'; import { LONGER_RAW } from './stories-longer';
/**
 * Every story, in the order it is shown.
 * Raw lines: `#` slug | passages | the ayah it turns on | honour (m, f or -) | kind (p prophets, q other stories of the Quran)
 * N name, H hook, P passage, L lesson. Languages: English | Urdu | Roman Urdu | Bengali | Arabic | French.
 */
export type Story = { slug: string; scene: string; refs: [number, number, number][]; key: [number, number]; honour: 'm' | 'f' | '-'; kind: 'p' | 'q'; name: T6; hook: T6; paras: T6[]; learn: T6[] };
const five = (s: string) => { const p = s.split('|').map((x) => x.trim()); if (p.length !== 6 || p.some((x) => !x)) throw new Error(`Not six languages: ${s.slice(0, 60)}`); return p as T6; };
const blocks = (raw: string) => raw.trim().split(/\n(?=# )/).map((b) => { const [head, ...lines] = b.trim().split('\n'); const of = (k: string) => lines.filter((l) => l.startsWith(k + ' ')).map((l) => five(l.slice(2))); return { head: head.slice(2).split('|').map((x) => x.trim()), of }; });
const added: Story[] = blocks(NEW_1 + NEW_2.trimStart()).map(({ head: [slug, refs, key, honour, kind], of }) => ({ slug, scene: slug, refs: refs.split(',').map((r) => { const [s, a, b] = r.trim().split(/[:-]/).map(Number); return [s, a, b ?? a]; }), key: key.split(':').map(Number) as [number, number], honour: honour as 'm', kind: kind as 'p', name: of('N')[0], hook: of('H')[0], paras: of('P'), learn: of('L') }));
const longer = Object.fromEntries(blocks(LONGER_RAW).map(({ head: [slug], of }) => [slug, of('P')]));
/** Where the two further passages go, so each story still runs in order. */
const ORDER_OF: Record<string, (p: T6[], x: T6[], m: T6) => T6[]> = {
  adam: (p, x, m) => [p[0], x[0], p[1], x[1], m], nuh: (p, x, m) => [p[0], x[0], p[1], m, x[1]], ibrahim: (p, x, m) => [p[0], x[0], p[1], m, x[1]],
  yusuf: (p, x, m) => [p[0], x[0], p[1], x[1], m], musa: (p, x, m) => { const cut = p[1].map((t) => t.search(/[.۔।]\s/) + 1); return [p[0], x[0], p[1].map((t, i) => t.slice(0, cut[i])) as T6, x[1], p[1].map((t, i) => t.slice(cut[i]).trim()) as T6, m]; }, yunus: (p, x, m) => [p[0], x[0], p[1], m, x[1]],
  ayyub: (p, x, m) => [p[0], x[0], p[1], x[1], m], sulayman: (p, x, m) => [p[0], x[0], p[1], m, x[1]], isa: (p, x, m) => [p[0], p[1], x[1], x[0], m], kahf: (p, x, m) => [p[0], x[0], p[1], m, x[1]],
};
const first: Story[] = STORIES.map((s) => ({ slug: s.slug, scene: s.slug, refs: s.refs, key: MORE[s.slug].key, honour: s.slug === 'kahf' ? '-' : 'm', kind: s.slug === 'kahf' ? 'q' : 'p', name: s.name, hook: s.hook, paras: ORDER_OF[s.slug](s.paras, longer[s.slug], MORE[s.slug].para), learn: MORE[s.slug].learn }));
const SEQ = ['adam', 'nuh', 'hud', 'salih', 'ibrahim', 'ismail', 'yusuf', 'ayyub', 'shuayb', 'musa', 'khidr', 'dawud', 'sulayman', 'yunus', 'zakariyya', 'maryam', 'isa', 'kahf', 'gardens', 'dhulqarnayn', 'luqman', 'qarun', 'saba', 'fil'];
export const ALL_STORIES: Story[] = SEQ.map((x) => { const s = [...first, ...added].find((y) => y.slug === x); if (!s) throw new Error(x); return s; });
