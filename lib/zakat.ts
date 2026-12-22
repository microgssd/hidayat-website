export const NISAB_G = { silver: 612.36, gold: 87.48 };
export function zakat(x: { basis: 'silver' | 'gold'; price: number; cash: number; metal: number; stock: number; owed: number; debts: number }) {
  const net = Math.max(0, x.cash + x.metal + x.stock + x.owed - x.debts), nisab = NISAB_G[x.basis] * x.price; return { net, nisab, due: nisab > 0 && net >= nisab ? Math.round(net * 2.5) / 100 : 0 };
}
/** Reads what people really type: 1,00,000 or ১০০০ or ٥٠٠. */
export function amount(s: string) { const v = parseFloat(s.replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x660)).replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 0x6f0)).replace(/[০-৯]/g, (c) => String(c.charCodeAt(0) - 0x9e6)).replace(/٫/g, '.').replace(/[^\d.]/g, '')); return Number.isFinite(v) ? v : 0; }
