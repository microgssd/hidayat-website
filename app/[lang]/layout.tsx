import '@fontsource-variable/kufam/index.css';
import '@fontsource/alegreya-sans/400.css'; import '@fontsource/alegreya-sans/500.css'; import '@fontsource/alegreya-sans/700.css'; import '@fontsource/alegreya-sans/400-italic.css';
import '@fontsource/amiri-quran/index.css';
import '@fontsource/noto-naskh-arabic/400.css'; import '@fontsource/noto-naskh-arabic/600.css';
import '@fontsource/noto-nastaliq-urdu/400.css'; 
import '@fontsource/anek-bangla/400.css'; import '@fontsource/anek-bangla/600.css';
import '../globals.css';
import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { LANGS, HTML_LANG, dirOf, isLang, makeT, num } from '@/lib/i18n';
import App from '@/components/App';
import { getSettings } from '@/lib/settings';
import { Header, Footer, BottomBar, Player } from '@/components/Chrome';
import Leave from '@/components/Leave'; import { FAREWELL } from '@/content/kids'; import { ayahsOf, surahs, trans } from '@/lib/data';
import Opening from '@/components/Opening'; import Intro from '@/components/Intro';
type P = { params: Promise<{ lang: string }> };
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: [{ media: '(prefers-color-scheme: light)', color: '#0B5A41' }, { media: '(prefers-color-scheme: dark)', color: '#032019' }] };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params; if (!isLang(lang)) return {}; const t = makeT(lang);
  return { metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000'), title: { default: `${t('brand')} | ${t('tagline')}`, template: `%s | ${t('brand')}` }, description: t('memFree'), manifest: '/manifest.webmanifest', icons: { icon: [{ url: '/icon.svg', type: 'image/svg+xml' }, { url: '/icon-192.png', sizes: '192x192' }], apple: '/apple-touch-icon.png' }, openGraph: { siteName: t('brand'), type: 'website', title: t('brand'), description: t('tagline') }, alternates: { languages: Object.fromEntries(LANGS.map((l) => [HTML_LANG[l], `/${l}`])) } };
}
// Runs before the first paint: picks day or night, and marks a first visit so the opening shows without a flash.
const BOOT = `try{var r=document.documentElement,s=localStorage.getItem('hidayat:theme');r.dataset.theme=s||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');if(!localStorage.getItem('hidayat:seen')||sessionStorage.getItem('hidayat:open'))r.classList.add('first')}catch(e){}try{if(!sessionStorage.getItem('hidayat:intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('intro')}catch(e){}`;
export default async function Layout({ children, params }: P & { children: React.ReactNode }) {
  const { lang } = await params; if (!isLang(lang)) notFound(); const s = await getSettings();
  return <html lang={HTML_LANG[lang]} dir={dirOf(lang)} data-lang={lang} data-theme="light" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: BOOT }} /></head><body><App lang={lang} site={{ android: s.android, ios: s.ios, notice: s.notice?.on ? s.notice : null }}><Intro name={makeT(lang)('brand')} latin={lang === 'en' || lang === 'roman' || lang === 'fr'} /><Opening lang={lang} /><Header /><main id="main" tabIndex={-1}>{children}</main><Footer /><Player /><BottomBar /><Leave verses={FAREWELL.map(([a, b]) => { const v = ayahsOf(a)[b - 1]; return { ar: v.ar, tr: lang === 'ar' ? '' : trans(v, lang), at: `${lang === 'ar' || lang === 'ur' ? surahs()[a - 1].ar : surahs()[a - 1].name} ${num(`${a}:${b}`, lang)}` }; })} /></App></body></html>;
}
