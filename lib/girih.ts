/**
 * Star-and-cross strapwork built the way the old tile makers did it: lay out octagons and squares, then from the
 * middle of every side send out two lines at a contact angle. Changing that one angle changes the whole pattern.
 */
export const CELL = 100;
const R = CELL / 2, SQ = (CELL / (1 + Math.SQRT2)) / 2;
function star(cx: number, cy: number, r: number, n: number, turn: number, th: number) {
  const s = r / (Math.cos(Math.PI / n) + Math.sin(Math.PI / n) * Math.tan(th)); let d = '';
  for (let i = 0; i < n; i++) {
    const a = turn + (i * 2 * Math.PI) / n, b = a + Math.PI / n;
    d += `${i ? 'L' : 'M'}${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}L${(cx + s * Math.cos(b)).toFixed(2)} ${(cy + s * Math.sin(b)).toFixed(2)}`;
  }
  return d + 'Z';
}
export function girih(deg: number) {
  const th = (deg * Math.PI) / 180; let d = star(R, R, R, 8, 0, th);
  for (const [x, y] of [[0, 0], [CELL, 0], [0, CELL], [CELL, CELL]]) d += star(x, y, SQ, 4, Math.PI / 4, th);
  return d;
}
/** An eight-pointed star (two squares), centred on x,y. */
export function khatim(x: number, y: number, r: number) {
  const inner = r * Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8); let d = '';
  for (let i = 0; i < 16; i++) { const a = (i * Math.PI) / 8, q = i % 2 ? inner : r; d += `${i ? 'L' : 'M'}${(x + q * Math.cos(a)).toFixed(2)} ${(y + q * Math.sin(a)).toFixed(2)}`; }
  return d + 'Z';
}
/** Pointed arch as a CSS polygon. Heights use cqw so the curve keeps its shape at any size. */
export function archPolygon(h = 46, steps = 18) {
  const b = (t: number, p: number[]) => (1 - t) ** 3 * p[0] + 3 * (1 - t) ** 2 * t * p[1] + 3 * (1 - t) * t * t * p[2] + t ** 3 * p[3]; const L: [number, number][] = [];
  for (let i = 0; i <= steps; i++) { const t = i / steps; L.push([b(t, [0, 0, 24, 50]), b(t, [h, h * 0.42, h * 0.27, 0])]); }
  const pts = [...L, ...L.slice(0, -1).reverse().map(([x, y]) => [100 - x, y] as [number, number])];
  return `polygon(0% 100%, ${pts.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}cqw`).join(', ')}, 100% 100%)`;
}
