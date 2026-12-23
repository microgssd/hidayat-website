/**
 * Shows each posture of salah without drawing a body: a prayer mat seen from above, with marks where the feet, knees,
 * hands and forehead rest, and beside it a star at the height of the head. The mobile app uses these same drawings.
 */
export type MatPos = 'stand' | 'raise' | 'ruku' | 'sujud' | 'sit' | 'final' | 'right' | 'left';
export const MAT_POS: MatPos[] = ['stand', 'raise', 'ruku', 'sujud', 'sit', 'final', 'right', 'left'];
export const MARK = { feet: '#8FE0D2', knees: '#F2A65A', hands: '#B9CBFF', head: '#FFE08A' };
const star = (x: number, y: number, r: number, f: string, e = '') => { let d = ''; for (let i = 0; i < 16; i++) { const a = (i * Math.PI) / 8, q = i % 2 ? r * 0.765 : r; d += `${i ? 'L' : 'M'}${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; } return `<path d="${d}Z" fill="${f}" ${e}/>`; };
const ov = (x: number, y: number, a: number, b: number, f: string, rot = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="#ffffff" stroke-opacity=".75" stroke-width="1.5"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}/>`;
const line = (d: string, c: string, w = 2, e = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const feet = ov(88, 306, 9, 19, MARK.feet) + ov(122, 306, 9, 19, MARK.feet), knees = ov(86, 214, 12, 12, MARK.knees) + ov(124, 214, 12, 12, MARK.knees);
/** Where each posture touches the mat. */
const TOUCH: Record<MatPos, string> = {
  stand: feet, raise: feet, ruku: feet,
  sujud: star(105, 92, 14, MARK.head, 'stroke="#fff" stroke-width="1.5"') + ov(70, 112, 10, 14, MARK.hands) + ov(140, 112, 10, 14, MARK.hands) + knees + ov(88, 306, 9, 8, MARK.feet) + ov(122, 306, 9, 8, MARK.feet),
  sit: knees + ov(84, 262, 9, 30, MARK.feet) + ov(126, 306, 9, 8, MARK.feet) + ov(80, 196, 8, 10, MARK.hands) + ov(130, 196, 8, 10, MARK.hands),
  final: knees + ov(112, 266, 9, 30, MARK.feet, -48) + ov(134, 306, 9, 8, MARK.feet) + ov(80, 196, 8, 10, MARK.hands) + ov(130, 196, 8, 10, MARK.hands),
  right: '', left: '',
};
TOUCH.right = TOUCH.sit; TOUCH.left = TOUCH.sit;
/** Height of the head: standing, bowed level, sitting, on the ground. */
const HIGH: Record<MatPos, number> = { stand: 74, raise: 74, ruku: 176, sujud: 306, sit: 216, final: 216, right: 216, left: 216 };
export function mat(p: MatPos) {
  const y = HIGH[p], arch = 'M44 316V122C44 92 82 88 105 54C128 88 166 92 166 122V316';
  const extra = p === 'raise' ? line('M206 132V104m-7 8 7-8 7 8M274 132V104m-7 8 7-8 7 8', MARK.hands, 3) : p === 'ruku' ? line('M206 176H226M254 176H276', '#FFF1CC', 3) : p === 'right' ? line('M256 196c18 2 24 12 24 26m-8-9 8 10 8-10', '#FFF1CC', 3) : p === 'left' ? line('M224 196c-18 2-24 12-24 26m-8-9 8 10 8-10', '#FFF1CC', 3) : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 350"><rect width="300" height="350" rx="18" fill="#0E1D4C"/>`
    + `<path d="M105 8l12 16H93z" fill="#E3BD6B"/><rect x="22" y="30" width="166" height="306" rx="4" fill="#7E2417"/><rect x="29" y="37" width="152" height="292" fill="none" stroke="#E3BD6B" stroke-width="2"/>`
    + `<path d="${arch}" fill="#0B5E68" stroke="#E3BD6B" stroke-width="2.5"/>${Array.from({ length: 17 }, (_, i) => line(`M${28 + i * 9.6} 336v7M${28 + i * 9.6} 30v-6`, '#F6EAD0', 1.6)).join('')}${[54, 156].map((x) => star(x, 58, 9, '#E3BD6B') + star(x, 58, 5, '#7E2417')).join('')}`
    + (p === 'sujud' ? '' : star(105, 92, 14, 'none', 'stroke="#FFE08A" stroke-width="1.5" stroke-dasharray="3 4"')) + TOUCH[p]
    + `<rect x="206" y="318" width="70" height="4" rx="2" fill="#E3BD6B"/>${line(`M240 ${y + 16}V316`, '#5E7CC4', 2, 'stroke-dasharray="2 7"')}<circle cx="240" cy="${y}" r="24" fill="#FFE08A" opacity=".18"/>${star(240, y, 13, MARK.head)}${extra}</svg>`;
}
