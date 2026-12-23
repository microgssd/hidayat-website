'use client';
import { useApp } from '@/components/App';
export default function ErrorPage({ reset }: { reset: () => void }) { const { t } = useApp(); return <div className="wrap story"><h1>{t('e_generic')}</h1><button className="btn" onClick={reset}>{t('reset')}</button></div>; }
