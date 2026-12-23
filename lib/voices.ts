import 'server-only'; import { store, storeReady, ApiError } from './store'; import { SAYS } from '../content/namaz';
/** Recordings of the words of salah by the site's own reciter. Each replaces the computer voice on the website and in the app. */
export type Voice = { type: string; data: string; at: number; by: string };
const TYPES: Record<string, (b: Buffer) => boolean> = { 'audio/mpeg': (b) => b.toString('latin1', 0, 3) === 'ID3' || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0), 'audio/mp4': (b) => b.toString('latin1', 4, 8) === 'ftyp', 'audio/webm': (b) => b.readUInt32BE(0) === 0x1a45dfa3, 'audio/ogg': (b) => b.toString('latin1', 0, 4) === 'OggS', 'audio/wav': (b) => b.toString('latin1', 0, 4) === 'RIFF' };
export const MAX_AUDIO = 2_000_000;
/** Which words have a recording, and when it was saved. Kept apart from the sound itself so it stays quick to read. */
export async function voiceList(): Promise<Record<string, number>> { if (!storeReady()) return {}; try { return (await store().get<Record<string, number>>('settings', 'voices')) ?? {}; } catch { return {}; } }
export async function saveVoice(id: string, data: string, by: string) {
  if (!Object.hasOwn(SAYS, id)) throw new ApiError('e_generic'); const b = Buffer.from(data, 'base64'); if (b.length < 200 || b.length > MAX_AUDIO) throw new ApiError('e_generic', 413);
  const type = Object.keys(TYPES).find((k) => TYPES[k](b)); if (!type) throw new ApiError('e_generic', 415); const at = Date.now();
  await store().set<Voice>('voices', id, { type, data: b.toString('base64'), at, by }); await store().update<Record<string, number>>('settings', 'voices', (d) => ({ ...d, [id]: at })); return at;
}
export async function dropVoice(id: string) { if (!Object.hasOwn(SAYS, id)) throw new ApiError('e_generic'); await store().update<Record<string, number>>('settings', 'voices', (d) => { const { [id]: _, ...rest } = d ?? {}; return rest; }); await store().del('voices', id); }
