import { wayMeta, wayPage, wayParams } from '@/components/Ways';
export const dynamicParams = false; export const generateStaticParams = wayParams('occasion'); export const generateMetadata = wayMeta('occasion'); export default wayPage('occasion');
