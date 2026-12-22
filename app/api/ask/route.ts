import { createHash } from 'node:crypto';
import { handle, body, str, ipOf, limit } from '@/lib/api';
import { currentUser, isMember } from '@/lib/auth';
import { ApiError } from '@/lib/store';
import { isLang } from '@/lib/i18n';
import { gather, answer, aiReady } from '@/lib/ask';
import { AI_ON } from '@/lib/site';
import { takeQuestion, giveBack } from '@/lib/quota';
export const maxDuration = 60;
export const POST = (req: Request) => handle(req, async () => {
  if (!AI_ON) throw new ApiError('e_generic', 404);
  const b = await body(req); const q = str(b.q).trim().slice(0, 500); const l = str(b.lang);
  if (q.length < 2 || !isLang(l)) throw new ApiError('e_generic');
  limit(`ask:${ipOf(req)}`, 30, 60e3);
  const sources = gather(q, l);
  if (!aiReady() || !sources.length) return { answer: null, sources: sources.slice(0, 6), ai: aiReady() };
  const u = await currentUser(); const who = u ? `u:${u.id}` : `ip:${createHash('sha256').update(ipOf(req)).digest('hex').slice(0, 24)}`;
  const left = await takeQuestion(who, u && (u.admin || isMember(u)) ? 50 : 5);
  try { const r = await answer(q, l, sources); return { answer: r.answer, sources: r.cited, ai: true, left }; }
  catch (e) { await giveBack(who); throw e; }
});
