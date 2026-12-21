'use client';
import Link from 'next/link'; import { useApp } from '@/components/App'; import Head from '@/components/Head';
export default function NotFound() { const { t, lang } = useApp(); return <><Head title={t('notFound')} angle={26} /><div className="wrap"><Link className="btn" href={`/${lang}`}>{t('home')}</Link></div></>; }
