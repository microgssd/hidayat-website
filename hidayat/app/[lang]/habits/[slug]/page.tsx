import { wayMeta, wayPage, wayParams } from '@/components/Ways';
export const dynamicParams = false; export const generateStaticParams = wayParams('habit'); export const generateMetadata = wayMeta('habit'); export default wayPage('habit');
