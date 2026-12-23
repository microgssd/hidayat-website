'use client';
import { useApp } from './App'; import Icon from './Icon';
import { S2 } from '@/content/strings2'; import { pick } from '@/lib/i18n';
export function ReadCount({ slugs }: { slugs: string[] }) {
  const { progress, lang, n, ready } = useApp(); const a = ready ? slugs.filter((s) => progress[`story:${s}`]?.v).length : 0;
  return <p className="note">{pick(S2.readOf, lang).replace('{a}', n(a)).replace('{b}', n(slugs.length))}</p>;
}
/** Marks a story as read. The mark follows the reader's account into the app. */
export function MarkRead({ slug }: { slug: string }) {
  const { progress, put, lang } = useApp(); const on = !!progress[`story:${slug}`]?.v;
  return <button className={on ? 'btn' : 'btn line'} aria-pressed={on} onClick={() => put(`story:${slug}`, on ? 0 : 1)}>{pick(on ? S2.read : S2.markRead, lang)}</button>;
}
/** Plays a run of ayahs, one after another. */
export function PlayRange({ s, a, end, title }: { s: number; a: number; end: number; title: string }) {
  const { play, t } = useApp(); return <button className="mini" onClick={() => play({ s, a, end, title })}><Icon n="play" size={18} />{t('play')}</button>;
}
