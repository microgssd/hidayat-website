import { DAYS } from '../content/days';
export type H = { y: number; m: number; d: number };
const F = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric' });
const noon = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 12);
/** Hijri date of a civil day. `adj` moves it to follow a local moon sighting: -1 where the month began a day later. */
export function toHijri(day: Date, adj = 0): H {
  const p = Object.fromEntries(F.formatToParts(new Date(noon(day) + adj * 864e5)).map((x) => [x.type, parseInt(x.value)])); return { y: p.year, m: p.month, d: p.day };
}
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);
export function upcoming(from: Date, adj: number, span = 370) {
  const out: { i: number; date: Date; h: H; inDays: number }[] = [];
  for (let n = 0; n < span; n++) { const date = addDays(from, n), h = toHijri(date, adj); DAYS.forEach((x, i) => { if (x.m === h.m && x.d === h.d) out.push({ i, date, h, inDays: n }); }); }
  return out;
}
/** Every civil day of the Hijri month that contains `day`. */
export function monthOf(day: Date, adj: number) {
  let s = addDays(day, 1 - toHijri(day, adj).d); while (toHijri(s, adj).d !== 1) s = addDays(s, -1);
  const m = toHijri(s, adj).m, days: Date[] = []; for (let d = s; toHijri(d, adj).m === m && days.length < 31; d = addDays(d, 1)) days.push(d); return days;
}
