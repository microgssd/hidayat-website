'use client';
import { useApp } from './App'; import Icon from './Icon'; import { X } from '@/content/extra'; import { pick } from '@/lib/i18n';
export default function Copy({ text }: { text: string }) { const { lang, say, t } = useApp(); return <button className="mini" onClick={async () => { try { await navigator.clipboard.writeText(text); say(t('copied')); } catch { say(t('e_generic')); } }}><Icon n="copy" size={17} />{pick(X.copy, lang)}</button>; }
