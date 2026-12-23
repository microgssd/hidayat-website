import { EMBLEM } from './brand';
/**
 * The opening: stars begin to glitter, a thin ring of light waxes into a crescent, the crescent settles, and one gold line
 * draws the arch and dome around it. Drawn from the time alone, so the website and the app (lib/intro.dart) look the same.
 * To make it faster or slower, change PACE in both files. Nothing here is a living being.
 */
export const PACE = 1; // seconds are multiplied by this
export const TIME = { stars: [0, 1.3], ring: [0.15, 0.95], wax: [0.5, 2.3], settle: [2.35, 3.25], arch: [2.9, 4.2], dome: [3.45, 4.5], fill: [4.25, 4.95], name: [4.45, 5.15], out: [5.75, 6.5] } as const;
export const END = TIME.out[1] * PACE;
type Span = readonly [number, number];
const cl = (x: number) => Math.min(1, Math.max(0, x));
const io = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (2 - 2 * x) ** 3 / 2), soft = (x: number) => 1 - (1 - x) ** 3;
export const at = (t: number, s: Span, ease: 'io' | 'soft' = 'io') => { const p = cl((t / PACE - s[0]) / (s[1] - s[0])); return ease === 'io' ? io(p) : soft(p); };
const mix = (a: number, b: number, p: number) => a + (b - a) * p; const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const D = [...EMBLEM.matchAll(/ d="([^"]+)"/g)].map((m) => m[1]); // arch left, arch right, crescent, dome left, dome right
/** The crescent of the emblem as two circles, in emblem units. */
const MOON = { x: 250.7, y: 228, r: 61, dx: 28.8, dy: -21.5, inner: 49.3 };
export function makeIntro(ctx: CanvasRenderingContext2D) {
  const L = D.map((d, i) => i > 2 ? d.slice(0, -1) : d), /* the dome is drawn without the seam down its middle */ P = D.map((d) => new Path2D(d)), Q = L.map((d) => new Path2D(d)), len = L.map((d) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', d); return e.getTotalLength(); });
  const grad = (x0: number, y0: number, x1: number, y1: number, c: [number, string][]) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const [o, k] of c) g.addColorStop(o, k); return g; };
  const gold = (x0: number, y0: number, x1: number, y1: number) => grad(x0, y0, x1, y1, [[0, '#FFF0AE'], [0.45, '#F3CE6E'], [1, '#C08E2C']]);
  /** Draws one moment. Returns where the name belongs. */
  return (w: number, h: number, t: number) => {
    const W = Math.min(w * 0.54, h * 0.4, 330), k = W / 502, ox = w / 2 - W / 2, oy = h * 0.43 - W * 0.56, s = t / PACE;
    const bg = ctx.createRadialGradient(w / 2, h * 0.42, 0, w / 2, h * 0.42, Math.hypot(w, h) * 0.6); bg.addColorStop(0, '#0B4A37'); bg.addColorStop(0.55, '#04291F'); bg.addColorStop(1, '#010F0B'); ctx.globalAlpha = 1; ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    const ring = at(t, TIME.ring, 'soft'), wax = at(t, TIME.wax), go = at(t, TIME.settle), R = mix(Math.min(w * 0.2, h * 0.14, 105), MOON.r * k, go), mx = mix(w / 2, ox + MOON.x * k, go), my = mix(h * 0.43, oy + MOON.y * k, go), u = R / MOON.r;
    const n = Math.round(Math.min(260, Math.max(110, (w * h) / 3000))), show = at(t, TIME.stars, 'soft');
    for (let i = 0; i < n; i++) {
      const x = rnd(i) * w, y = ((rnd(i + 400) * h - s * (2 + rnd(i + 9) * 5)) % h + h) % h, z = 0.5 + rnd(i + 77) ** 3 * 1.9, up = cl(show * 1.8 - rnd(i + 31) * 0.8) * (1 - ring * (1 - cl((Math.hypot(x - mx, y - my) / R - 1.05) * 4))) * (1 - go * (1 - cl((Math.max(Math.abs(x - w / 2) / (W * 0.62), Math.abs(y - oy - W * 0.68) / (W * 0.8)) - 1) * 4))) /* none in front of the moon or the emblem */, g = Math.abs(Math.sin(s * (0.9 + rnd(i + 5) * 1.5) + rnd(i + 60) * 6.3)) ** 5; if (up <= 0) continue;
      ctx.fillStyle = i % 3 ? '#FFFDF2' : '#FFE09A'; ctx.globalAlpha = up * (0.28 + 0.72 * g); ctx.beginPath(); ctx.arc(x, y, z * (0.8 + 0.5 * g), 0, 7); ctx.fill();
      if (i % 5 === 0 && g > 0.25) { const r = z * (3 + 6 * g); ctx.globalAlpha = up * g * 0.35; const q = ctx.createRadialGradient(x, y, 0, x, y, r * 1.5); q.addColorStop(0, '#FFE9B0'); q.addColorStop(1, '#FFE9B000'); ctx.fillStyle = q; ctx.beginPath(); ctx.arc(x, y, r * 1.5, 0, 7); ctx.fill(); ctx.globalAlpha = up * g; ctx.fillStyle = '#FFF6D8'; ctx.beginPath(); for (let j = 0; j < 16; j++) { const a = (j * Math.PI) / 8, m = j % 2 ? r * 0.26 : r * 0.9; ctx.lineTo(x + Math.cos(a) * m, y + Math.sin(a) * m); } ctx.fill(); }
    }
    // The moon: a full ring first, then the inner circle slides away to leave the emblem's own crescent.
    
    const gl = ctx.createRadialGradient(mx, my, R * 0.3, mx, my, R * 2.6); gl.addColorStop(0, '#FFE3A1'); gl.addColorStop(1, '#FFE3A100'); ctx.globalAlpha = ring * mix(0.3, 0.16, go) * (0.92 + 0.08 * Math.sin(s * 2)); ctx.fillStyle = gl; ctx.fillRect(mx - R * 2.6, my - R * 2.6, R * 5.2, R * 5.2);
    const crescent = () => { const a = mix(0.02, 1, wax), cx = mx + MOON.dx * u * a, cy = my + MOON.dy * u * a, r = mix(R * 0.965, MOON.inner * u, wax); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.arc(cx, cy, r, 0, 2 * Math.PI, true); ctx.clip('evenodd'); ctx.beginPath(); ctx.arc(mx, my, R, 0, 7); ctx.fillStyle = gold(mx + R * 0.8, my - R, mx - R * 0.8, my + R); ctx.fill(); ctx.restore(); };
    ctx.globalAlpha = ring; crescent();
    // One gold line, then gold and cream fill it.
    const fill = at(t, TIME.fill), line = 1 - at(t, [TIME.fill[1] - 0.35, TIME.fill[1] + 0.1]); ctx.save(); ctx.translate(ox, oy); ctx.scale(k, k);
    [0, 1, 3, 4].forEach((i) => { const p = at(t, i < 2 ? TIME.arch : TIME.dome); if (fill > 0) { ctx.globalAlpha = fill; ctx.fillStyle = i === 0 ? gold(230, 0, 20, 490) : i === 1 ? grad(251, 0, 480, 490, [[0, '#F6CE68'], [0.5, '#C4912F'], [1, '#FFD978']]) : i === 3 ? grad(84, 305, 251, 505, [[0, '#FFFBF0'], [1, '#EFE5D0']]) : grad(250, 305, 416, 505, [[0, '#F3EAD7'], [1, '#D8CAAC']]); ctx.fill(P[i]); }
      if (p > 0 && line > 0) { ctx.globalAlpha = line; ctx.strokeStyle = '#F8D98A'; ctx.lineWidth = 2.2 / k; ctx.lineCap = 'round'; ctx.setLineDash([len[i] * p, len[i] * 2]); ctx.stroke(Q[i]); ctx.setLineDash([]); } });
    ctx.restore(); ctx.globalAlpha = 1; return { y: oy + W * 1.06, size: W * 0.255 };
  };
}
