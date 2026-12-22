import { CalculationMethod, Coordinates, Madhab, PrayerTimes, Qibla, HighLatitudeRule } from 'adhan';
export type Place = { name: string; lat: number; lng: number; tz: string; method: MethodId };
export const METHODS = { Karachi: 'Karachi (University of Islamic Sciences)', MuslimWorldLeague: 'Muslim World League', UmmAlQura: 'Umm al-Qura, Makkah', Egyptian: 'Egyptian Survey', NorthAmerica: 'ISNA, North America', Dubai: 'Dubai', Singapore: 'Singapore', Turkey: 'Diyanet, Turkey', MoonsightingCommittee: 'Moonsighting Committee' } as const;
export type MethodId = keyof typeof METHODS;
const C = (name: string, lat: number, lng: number, tz: string, method: MethodId): Place => ({ name, lat, lng, tz, method });
export const CITIES: Place[] = [
  C('Kolkata', 22.5726, 88.3639, 'Asia/Kolkata', 'Karachi'), C('Delhi', 28.6139, 77.209, 'Asia/Kolkata', 'Karachi'), C('Mumbai', 19.076, 72.8777, 'Asia/Kolkata', 'Karachi'), C('Hyderabad', 17.385, 78.4867, 'Asia/Kolkata', 'Karachi'), C('Lucknow', 26.8467, 80.9462, 'Asia/Kolkata', 'Karachi'), C('Srinagar', 34.0837, 74.7973, 'Asia/Kolkata', 'Karachi'), C('Bengaluru', 12.9716, 77.5946, 'Asia/Kolkata', 'Karachi'), C('Chennai', 13.0827, 80.2707, 'Asia/Kolkata', 'Karachi'),
  C('Dhaka', 23.8103, 90.4125, 'Asia/Dhaka', 'Karachi'), C('Chattogram', 22.3569, 91.7832, 'Asia/Dhaka', 'Karachi'), C('Sylhet', 24.8949, 91.8687, 'Asia/Dhaka', 'Karachi'),
  C('Karachi', 24.8607, 67.0011, 'Asia/Karachi', 'Karachi'), C('Lahore', 31.5204, 74.3587, 'Asia/Karachi', 'Karachi'), C('Islamabad', 33.6844, 73.0479, 'Asia/Karachi', 'Karachi'),
  C('Makkah', 21.4225, 39.8262, 'Asia/Riyadh', 'UmmAlQura'), C('Madinah', 24.4672, 39.6111, 'Asia/Riyadh', 'UmmAlQura'), C('Riyadh', 24.7136, 46.6753, 'Asia/Riyadh', 'UmmAlQura'), C('Dubai', 25.2048, 55.2708, 'Asia/Dubai', 'Dubai'), C('Doha', 25.2854, 51.531, 'Asia/Qatar', 'UmmAlQura'), C('Cairo', 30.0444, 31.2357, 'Africa/Cairo', 'Egyptian'), C('Istanbul', 41.0082, 28.9784, 'Europe/Istanbul', 'Turkey'),
  C('Kuala Lumpur', 3.139, 101.6869, 'Asia/Kuala_Lumpur', 'Singapore'), C('Jakarta', -6.2088, 106.8456, 'Asia/Jakarta', 'Singapore'), C('Singapore', 1.3521, 103.8198, 'Asia/Singapore', 'Singapore'),
  C('London', 51.5074, -0.1278, 'Europe/London', 'MoonsightingCommittee'), C('Paris', 48.8566, 2.3522, 'Europe/Paris', 'MuslimWorldLeague'), C('New York', 40.7128, -74.006, 'America/New_York', 'NorthAmerica'), C('Toronto', 43.6532, -79.3832, 'America/Toronto', 'NorthAmerica'), C('Calgary', 51.0447, -114.0719, 'America/Edmonton', 'NorthAmerica'), C('Sydney', -33.8688, 151.2093, 'Australia/Sydney', 'MuslimWorldLeague'),
];
export const SOUTH_ASIA = ['Asia/Kolkata', 'Asia/Calcutta', 'Asia/Dhaka', 'Asia/Karachi'];
export type Prefs = { place: Place; method: MethodId; asr: 'hanafi' | 'standard' };
export function defaultPrefs(tz: string): Prefs {
  const z = tz === 'Asia/Calcutta' ? 'Asia/Kolkata' : tz; const place = CITIES.find((c) => c.tz === z) ?? CITIES.find((c) => c.name === 'Makkah')!;
  return { place, method: place.method, asr: SOUTH_ASIA.includes(z) ? 'hanafi' : 'standard' };
}
export const ORDER = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'] as const;
export type PName = (typeof ORDER)[number];
/** The calendar day it is right now in that place, whatever the clock of this device says. */
export function dayIn(tz: string, now: Date) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(now).map((x) => [x.type, +x.value]));
  return new Date(p.year, p.month - 1, p.day, 12);
}
export function timesFor(p: Prefs, day: Date): Record<PName, Date> {
  const c = new Coordinates(p.place.lat, p.place.lng), m = CalculationMethod[p.method]();
  m.madhab = p.asr === 'hanafi' ? Madhab.Hanafi : Madhab.Shafi; m.highLatitudeRule = HighLatitudeRule.recommended(c);
  const t = new PrayerTimes(c, day, m); return { fajr: t.fajr, sunrise: t.sunrise, dhuhr: t.dhuhr, asr: t.asr, maghrib: t.maghrib, isha: t.isha };
}
export type Phase = 'night' | 'dawn' | 'day' | 'late' | 'dusk';
export function skyNow(p: Prefs, now: Date) {
  const day = dayIn(p.place.tz, now), t = timesFor(p, day); const other = (n: number) => { const d = new Date(day); d.setDate(d.getDate() + n); return timesFor(p, d); };
  const five = ORDER.filter((x) => x !== 'sunrise'); const up = five.find((x) => t[x] > now);
  const next = up ? { name: up as PName, at: t[up] } : { name: 'fajr' as PName, at: other(1).fajr };
  const phase: Phase = now < t.fajr || now >= t.isha ? 'night' : now < t.sunrise ? 'dawn' : now < t.asr ? 'day' : now < t.maghrib ? 'late' : 'dusk';
  const sun = now >= t.sunrise && now < t.maghrib; const a = sun ? t.sunrise : now < t.sunrise ? other(-1).maghrib : t.maghrib, b = sun ? t.maghrib : now < t.sunrise ? t.sunrise : other(1).sunrise;
  return { times: t, next, phase, sun, along: Math.min(1, Math.max(0, (+now - +a) / (+b - +a))) };
}
export const qiblaOf = (p: Place) => Qibla(new Coordinates(p.lat, p.lng));
