import { wayMeta, wayPage, wayParams } from '@/components/Ways';
export const dynamicParams = false; export const generateStaticParams = wayParams('ritual'); export const generateMetadata = wayMeta('ritual'); export default wayPage('ritual');
