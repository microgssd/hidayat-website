'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useApp, api, ls, type Me } from './App';
import { S2 } from '@/content/strings2';
import { localeOf, pick, type UIKey } from '@/lib/i18n';
function Password() {
  const { t, lang } = useApp(); const [msg, setMsg] = useState(''), [open, setOpen] = useState(false); const w = (k: string) => pick(S2[k], lang);
  if (!open) return <button className="txt" onClick={() => setOpen(true)}>{w('changePw')}</button>;
  return <form className="form" onSubmit={async (e) => { e.preventDefault(); const f = e.currentTarget; const r = await api('auth/password', Object.fromEntries(new FormData(f))); setMsg(r.error ? t(r.error) : w('saved')); if (!r.error) f.reset(); }}><label>{w('curPw')}<input name="current" type="password" autoComplete="current-password" required dir="ltr" /></label><label>{w('newPw')}<input name="password" type="password" autoComplete="new-password" required minLength={8} dir="ltr" /></label>{msg && <p role="status">{msg}</p>}<button className="btn line">{w('save')}</button></form>;
}
export default function Account({ books }: { books: { slug: string; title: string }[] }) {
  const { t, lang, me, setMe, signOut } = useApp(); const [up, setUp] = useState(true), [err, setErr] = useState<UIKey | ''>(''), [busy, setBusy] = useState(false); if (me === undefined) return <div style={{ minHeight: 320 }} />;
  if (!me) return <form className="form auth orn" onSubmit={async (e) => { e.preventDefault(); setErr(''); setBusy(true); const f = new FormData(e.currentTarget); const r = await api<{ user: Me }>(`auth/${up ? 'signup' : 'login'}`, Object.fromEntries(f)); setBusy(false); if (r.error) setErr(r.error); else setMe(r.user); }}>
    <h2>{t(up ? 'signUp' : 'signIn')}</h2>{up && <label>{t('name')}<input name="name" autoComplete="name" maxLength={60} /></label>}<label>{t('email')}<input name="email" type="email" autoComplete="email" required dir="ltr" /></label><label>{t('password')}<input name="password" type="password" autoComplete={up ? 'new-password' : 'current-password'} required minLength={8} dir="ltr" /></label>{err && <p role="alert" className="err">{t(err)}</p>}<button className="btn" disabled={busy}>{t(up ? 'signUp' : 'signIn')}</button><button type="button" className="txt" onClick={() => { setUp(!up); setErr(''); }}>{t(up ? 'haveAcc' : 'signUp')}</button></form>;
  const mine = books.filter((b) => me.member || me.admin || me.books.includes(b.slug));
  return <div className="acct orn"><h2>{me.name}{me.member && <span className="badge">{t('member')}</span>}</h2><p dir="ltr">{me.email}</p><p>{me.lifetime ? t('lifetimeMember') : me.member ? t('memberUntil', { d: new Date(me.memberUntil!).toLocaleDateString(localeOf(lang), { dateStyle: 'long' }) }) : <Link href={`/${lang}/membership`}>{t('memTitle')}</Link>}</p><p>{t('devices', { a: me.devices, b: me.deviceLimit })}</p><p className="note">{pick(S2.synced, lang)}</p>
    {mine.length > 0 && <><h3>{t('myBooks')}</h3><ul className="refs">{mine.map((b) => <li key={b.slug}><Link href={`/${lang}/shop/${b.slug}`}>{b.title}</Link></li>)}</ul></>}
    <div className="row"><Link className="btn" href={`/${lang}/journey`}>{t('journey')}</Link>{me.admin && <Link className="btn line" href={`/${lang}/admin`}>{t('admin')}</Link>}<button className="btn line" onClick={signOut}>{t('signOut')}</button></div>
    <Password />
    <button className="txt err" onClick={async () => { if (confirm(t('deleteSure'))) { const r = await api('auth/delete', {}); if (!r.error) { ls.del('progress'); location.reload(); } } }}>{t('deleteAcc')}</button></div>;
}
