import '@fontsource-variable/kufam/index.css';
import '@fontsource/alegreya-sans/400.css'; import '@fontsource/alegreya-sans/500.css'; import '@fontsource/alegreya-sans/700.css'; import '@fontsource/alegreya-sans/400-italic.css';
import '@fontsource/amiri-quran/index.css';
import '@fontsource/noto-naskh-arabic/400.css'; import '@fontsource/noto-naskh-arabic/600.css';
import '@fontsource/noto-nastaliq-urdu/400.css'; import '@fontsource/noto-nastaliq-urdu/600.css';
import '@fontsource/anek-bangla/400.css'; import '@fontsource/anek-bangla/600.css';
import '../globals.css';
import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { LANGS, HTML_LANG, dirOf, isLang, makeT } from '@/lib/i18n';
import App from '@/components/App';
import { Header, Footer, BottomBar, Player } from '@/components/Chrome';
import Opening from '@/components/Opening';
type P = { params: Promise<{ lang: string }> };
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: [{ media: '(prefers-color-scheme: light)', color: '#1D3F94' }, { media: '(prefers-color-scheme: dark)', color: '#0A1230' }] };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params; if (!isLang(lang)) return {}; const t = makeT(lang);
  return { metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000'), title: { default: `${t('brand')} | ${t('tagline')}`, template: `%s | ${t('brand')}` }, description: t('memFree'), manifest: '/manifest.webmanifest', icons: { icon: '/icon.svg' }, openGraph: { siteName: t('brand'), type: 'website', title: t('brand'), description: t('tagline') }, alternates: { languages: Object.fromEntries(LANGS.map((l) => [HTML_LANG[l], `/${l}`])) } };
}
// Runs before the first paint: picks day or night, and marks a first visit so the opening shows without a flash.
const BOOT = `try{var r=document.documentElement,s=localStorage.getItem('hidayat:theme');r.dataset.theme=s||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');if(!localStorage.getItem('hidayat:seen')||sessionStorage.getItem('hidayat:open'))r.classList.add('first')}catch(e){}`;
export default async function Layout({ children, params }: P & { children: React.ReactNode }) {
  const { lang } = await params; if (!isLang(lang)) notFound();
  return <html lang={HTML_LANG[lang]} dir={dirOf(lang)} data-lang={lang} data-theme="light" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: BOOT }} /></head><body><App lang={lang}><Opening lang={lang} /><Header /><main id="main" tabIndex={-1}>{children}</main><Footer /><Player /><BottomBar /></App></body></html>;
}
