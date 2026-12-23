import 'server-only';
import { surahs, ayahsOf, cleanBn } from './data';
import hadith from '../content/hadith40.json';
import duas from '../content/duas-hadith.json';
export type Hit = { kind: 'q' | 'h' | 'd'; s?: number; a?: number; i?: number; score: number };
export const plainAr = (s: string) => s.replace(/[\u064b-\u065f\u0670\u0640\u06d6-\u06ed\u08f0-\u08ff]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/[ىی]/g, 'ي').replace(/ة/g, 'ه').replace(/ک/g, 'ك');
/** Pickthall writes in older English, so everyday words are widened to the ones he uses. */
const MORE: Record<string, string[]> = {
  patience: ['steadfast', 'patient', 'persevere'], patient: ['steadfast', 'patience'], charity: ['alms', 'spend', 'poor'], anger: ['wrath'], angry: ['wrath'],
  anxiety: ['grieve', 'fear', 'ease', 'hardship'], anxious: ['grieve', 'fear', 'ease', 'hardship'], worried: ['grieve', 'fear', 'ease', 'hardship'], worry: ['grieve', 'fear', 'ease', 'hardship'], sad: ['grieve', 'grief'], sadness: ['grieve', 'grief'], depressed: ['grieve', 'despair'],
  forgiveness: ['forgive', 'pardon', 'repent'], interest: ['usury'], pray: ['worship', 'prayer'], praying: ['worship'], gossip: ['backbite', 'spy'], backbiting: ['backbite'],
  husband: ['wives', 'mates'], wife: ['wives', 'mates'], marriage: ['marry', 'mates'], heaven: ['garden', 'paradise'], hell: ['fire'], jesus: ['isa'], moses: ['musa'], abraham: ['ibrahim'], mary: ['maryam'],
  gratitude: ['thanks', 'thankful'], grateful: ['thanks', 'thankful'], knowledge: ['learned', 'knowledge'], alcohol: ['strong', 'drink', 'wine'], justice: ['equity', 'just'], death: ['die', 'taste'], ramadan: ['fasting'], fasting: ['ramadan'], hope: ['despair', 'mercy'], kindness: ['kindly', 'kind'], 'ধৈর্য': ['সবর'], 'নামাজ': ['সালাত'], 'রোজা': ['সাওম', 'সিয়াম'], 'দান': ['ব্যয়', 'সদকা'], 'মা': ['মাতা'], 'বাবা': ['পিতা'], 'ক্ষমা': ['তাওবা'],
};
const STOP = new Set('the a an of and or to in is are was were be it that this what how why who does do did for on with as at by from i you he she they we my your me say says said quran koran about can should will shall hath unto ye thou lo allah god islam muslim ki ke ka mein se hai hain ko kya aur ne par woh yeh kehta kehte baare کے کی کا میں سے ہے ہیں کو اور نے پر وہ یہ کیا جو نہیں قرآن بارے کہتا في من على ما ان لا الى عن هو يا الله و ও এর কি যে না তা এবং আর কে থেকে আল্লাহ করে কুরআন সম্পর্কে বলে কী কি আমি আমার میں مجھے feel am sad so very when ماذا يقول القران'.split(' ').map((w) => plainAr(w)));
export function tokens(s: string) {
  return (plainAr(s.toLowerCase().normalize('NFC')).match(/[\p{L}\p{M}]+/gu) ?? []).filter((w) => w.length > 1 && !STOP.has(w)).map(stem);
}
function stem(w: string) {
  if (/^[a-z]+$/.test(w)) return w.length > 4 ? w.replace(/(ness|ings?|edly|ed|es|s|ly|eth|est)$/, '').replace(/e$/, '') : w;
  if (/[\u0980-\u09ff]$/.test(w) && w.length > 4) return w.replace(/(ের|েরা|কে|তে|রা|ে|র)$/u, '');
  if (/^ال/.test(w) && w.length > 4) return w.slice(2);
  return w;
}
type Index = { docs: Hit[]; len: number[]; avg: number; post: Map<string, number[]> };
const g = globalThis as unknown as { __idx?: Index };
function index(): Index {
  if (g.__idx) return g.__idx;
  const docs: Hit[] = [], len: number[] = [], post = new Map<string, number[]>();
  const add = (h: Hit, text: string) => {
    const id = docs.push(h) - 1, tf = new Map<string, number>(); let n = 0;
    for (const t of tokens(text)) { tf.set(t, (tf.get(t) ?? 0) + 1); n++; }
    len.push(n); for (const [t, f] of tf) { const p = post.get(t); if (p) p.push(id, f); else post.set(t, [id, f]); }
  };
  for (const s of surahs()) ayahsOf(s.n).forEach((v, i) => add({ kind: 'q', s: s.n, a: i + 1, score: 0 }, `${v.ar} ${v.en} ${v.ur} ${v.ru} ${cleanBn(v.bn)}`));
  hadith.forEach((h, i) => add({ kind: 'h', i, score: 0 }, `${h.ar} ${h.en} ${h.ur} ${h.ru} ${h.bn}`));
  duas.forEach((h, i) => add({ kind: 'd', i, score: 0 }, `${Object.values(h.title).join(' ')} ${h.en} ${h.ur} ${h.ru} ${h.bn}`));
  return (g.__idx = { docs, len, post, avg: len.reduce((a, b) => a + b, 0) / len.length });
}
export function search(q: string, n = 30, widen = true): Hit[] {
  const ix = index(), w = new Map<string, number>();
  const raw = plainAr(q.toLowerCase()).match(/[\p{L}\p{M}]+/gu) ?? [];
  for (const t of tokens(q)) w.set(t, 1);
  if (widen) for (const r of raw) if (Object.hasOwn(MORE, r)) for (const m of MORE[r]) if (!w.has(stem(m))) w.set(stem(m), 0.55);
  const score = new Map<number, number>();
  for (const [t, boost] of w) {
    const p = ix.post.get(t); if (!p) continue;
    const idf = Math.log(1 + (ix.docs.length - p.length / 2 + 0.5) / (p.length / 2 + 0.5));
    for (let i = 0; i < p.length; i += 2) {
      const L = ix.len[p[i]], f = p[i + 1];
      score.set(p[i], (score.get(p[i]) ?? 0) + boost * idf * (f * 2.2) / (f + 1.2 * (0.6 + 0.4 * L / ix.avg)));
    }
  }
  return [...score].sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, n).map(([i, s]) => ({ ...ix.docs[i], score: s }));
}
