import { num, type Lang } from './i18n';
/** Currencies a gift can be given in, and the amounts offered. Change the amounts here; the server only accepts these. */
export const CURRENCIES = ['INR', 'AED', 'USD'] as const;
export type Currency = (typeof CURRENCIES)[number];
export const GIFTS: Record<Currency, number[]> = { INR: [101, 251, 501, 1001], AED: [10, 25, 50, 100], USD: [5, 10, 25, 50] };
export const isCurrency = (x: unknown): x is Currency => CURRENCIES.includes(x as Currency);
/** India gives in rupees, the UAE in dirhams, everyone else in US dollars. */
export const currencyOf = (country: string): Currency => (country === 'IN' ? 'INR' : country === 'AE' ? 'AED' : 'USD');
/** Used when the host does not say which country a visitor is in. */
export const currencyOfZone = (zone: string): Currency => (/^Asia\/(Kolkata|Calcutta)$/.test(zone) ? 'INR' : zone === 'Asia/Dubai' ? 'AED' : 'USD');
const DIRHAM: Record<Lang, string> = { en: 'AED {n}', ar: '{n} درهم', ur: '{n} درہم', roman: '{n} dirham', bn: '{n} দিরহাম', fr: '{n} AED' };
/** The marks around Arabic and Urdu amounts keep the sign in front of the number in right-to-left text. */
export const money = (n: number, c: Currency, l: Lang) => (c === 'AED' ? DIRHAM[l] : c === 'USD' && l === 'fr' ? '{n}\u00a0$' : l === 'ar' || l === 'ur' ? `\u2066${c === 'USD' ? '$' : '₹'}{n}\u2069` : c === 'USD' ? '${n}' : '₹{n}').replace('{n}', () => num(n, l));
/** Plain form for the admin pages. */
export const plain = (o: { rupees: number; amount?: number; currency?: string }) => (o.currency && o.currency !== 'INR' ? `${o.currency} ${(o.amount ?? 0).toLocaleString('en-IN')}` : `₹${o.rupees.toLocaleString('en-IN')}`);
