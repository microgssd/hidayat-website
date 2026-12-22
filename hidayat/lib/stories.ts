import 'server-only';
import { store, storeReady, ApiError } from './store';
import { getSettings } from './settings';
import { ALL_STORIES, type Story } from '../content/stories2';
import { SCENES } from './scene';
import { surahs } from './data';
import type { T6 } from './i18n';
/** Stories the admin wrote or changed. They replace the built-in one with the same name, or are added at the end. */
export async function changedStories(): Promise<Story[]> {
  if (!storeReady()) return []; try { return (await store().all<Story>('stories')).map(([, s]) => s); } catch (e) { console.error('Stories could not be read, using the built-in ones.', (e as Error).message); return []; }
}
export async function stories(withHidden = false): Promise<Story[]> {
  const mine = await changedStories(); const { hiddenStories: h } = await getSettings(); const all = [...ALL_STORIES.map((s) => mine.find((m) => m.slug === s.slug) ?? s), ...mine.filter((m) => !ALL_STORIES.some((s) => s.slug === m.slug))];
  return withHidden ? all : all.filter((s) => !h.includes(s.slug));
}
export function cleanStory(x: Record<string, unknown>): Story {
  const bad = (): never => { throw new ApiError('e_generic'); }; const slug = String(x.slug ?? '').toLowerCase(); if (!/^[a-z0-9-]{2,40}$/.test(slug)) bad();
  const five = (v: unknown, max: number): T6 => { const a = (Array.isArray(v) ? v : []).map((s) => String(s ?? '').trim().slice(0, max)); if (!a[0]) bad(); return [0, 1, 2, 3, 4, 5].map((i) => a[i] || a[0]) as T6; };
  const real = (s: number, a: number) => Number.isInteger(s) && Number.isInteger(a) && !!surahs()[s - 1] && a >= 1 && a <= surahs()[s - 1].count;
  const key = (x.key as number[])?.map(Number) as [number, number]; if (!key || !real(key[0], key[1])) bad();
  const refs = (Array.isArray(x.refs) ? x.refs : []).map((r) => (r as number[]).map(Number) as [number, number, number]); if (!refs.length || refs.length > 8 || refs.some((r) => !real(r[0], r[1]) || !real(r[0], r[2]) || r[2] < r[1])) bad();
  const scene = String(x.scene ?? slug); if (!SCENES.includes(scene)) bad(); const paras = (Array.isArray(x.paras) ? x.paras : []).slice(0, 20).map((p) => five(p, 4000)); if (!paras.length) bad();
  return { slug, scene, key, refs, honour: (['m', 'f', '-'] as const).find((h) => h === x.honour) ?? '-', kind: x.kind === 'p' ? 'p' : 'q', name: five(x.name, 120), hook: five(x.hook, 200), paras, learn: (Array.isArray(x.learn) ? x.learn : []).slice(0, 6).map((p) => five(p, 400)) };
}
