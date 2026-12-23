import type { Grow } from '../content/kids';
/**
 * A child's garden, drawn from the number of good deeds. Plants, light and water only: no person and no animal.
 * The mobile app draws it with the same symbols and places (exported by scripts/export-app.ts), so both look alike.
 */
export const SYMBOL: Record<Grow | 'sprout', string> = {
  flower: '<path d="M0 0C-1-9 1-16 0-24" fill="none" stroke="#2F8A5B" stroke-width="2.4" stroke-linecap="round"/><path d="M0-8c-7-1-10-5-11-10 6 0 10 4 11 10z" fill="#3AA376"/><circle cx="0" cy="-34" r="5" fill="#F2A0A0"/><circle cx="-7" cy="-29" r="5" fill="#F2A0A0"/><circle cx="7" cy="-29" r="5" fill="#F2A0A0"/><circle cx="-4.500" cy="-22" r="5" fill="#E8836B"/><circle cx="4.500" cy="-22" r="5" fill="#E8836B"/><circle cx="0" cy="-28" r="4.200" fill="#F2C14E"/>',
  tree: '<path d="M-5 0C-4-16-5-26-9-36L-3-30 0-40 3-30 9-36C5-26 4-16 5 0Z" fill="#6A4628"/><circle cx="0" cy="-58" r="21" fill="#1F6A4C"/><circle cx="-16" cy="-46" r="15" fill="#2A8059"/><circle cx="16" cy="-46" r="15" fill="#2A8059"/><circle cx="-8" cy="-66" r="12" fill="#349468"/><circle cx="9" cy="-65" r="11" fill="#349468"/><circle cx="-14" cy="-48" r="3.200" fill="#C2331F"/><circle cx="4" cy="-58" r="3.200" fill="#C2331F"/><circle cx="16" cy="-42" r="3.200" fill="#C2331F"/><circle cx="-4" cy="-70" r="3.200" fill="#C2331F"/>',
  lantern: '<path d="M0 0V-44" stroke="#7A4B2A" stroke-width="3" stroke-linecap="round"/><path d="M0-44H12V-38" fill="none" stroke="#7A4B2A" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="-27" r="15" fill="#FFE6A8" opacity=".35"/><path d="M6-34L12-40 18-34 20-26 16-18H8L4-26Z" fill="#F6A53C" stroke="#B98A2F" stroke-width="1.300"/><path d="M4-26H20M12-34V-18" stroke="#B98A2F" stroke-width="1"/>',
  star: '<path d="M0 0V-26" stroke="#B98A2F" stroke-width="2.200" stroke-linecap="round"/><path d="M0-46 3.700-42.300H9.400V-36.700L13-33 9.400-29.300V-23.700H3.700L0-20-3.700-23.700H-9.400V-29.300L-13-33-9.400-36.700V-42.300H-3.700Z" fill="#F2C14E" stroke="#B98A2F" stroke-width="1.200"/><circle cx="0" cy="-33" r="4" fill="#FFF1CC"/>',
  bush: '<circle cx="-9" cy="-8" r="9" fill="#2A8059"/><circle cx="9" cy="-8" r="9" fill="#2A8059"/><circle cx="0" cy="-13" r="11" fill="#349468"/><circle cx="-6" cy="-12" r="2" fill="#fff"/><circle cx="5" cy="-16" r="2" fill="#fff"/><circle cx="8" cy="-7" r="2" fill="#fff"/>',
  sprout: '<path d="M0 0V-9M0-6C-6-7-8-10-8-13-3-13-1-10 0-6ZM0-7C5-8 7-11 7-14 2-14 1-11 0-7Z" fill="#3AA376" stroke="#2F8A5B" stroke-width="1.400"/>',
};
/** Where each kind grows, back to front: x, y, size. A kind shows one more for every deeds in NEED. */
export const SPOTS: Record<Grow, [number, number, number][]> = {
  tree: [[52, 186, 0.86], [348, 188, 0.9], [112, 178, 0.68], [296, 178, 0.66], [22, 214, 1.02], [380, 216, 1.04]],
  lantern: [[146, 206, 0.8], [250, 206, 0.8], [88, 236, 1], [318, 236, 1], [168, 188, 0.6], [228, 188, 0.6]],
  star: [[200, 178, 0.62], [70, 262, 0.9], [338, 262, 0.9], [130, 246, 0.8], [276, 246, 0.8], [200, 288, 0.95]],
  bush: [[100, 212, 0.9], [302, 212, 0.9], [44, 244, 1.1], [360, 246, 1.1], [150, 282, 1.05], [252, 284, 1.05]],
  flower: [[120, 270, 0.9], [286, 272, 0.92], [36, 284, 1], [366, 286, 1], [94, 288, 0.8], [310, 290, 0.82], [174, 262, 0.72], [232, 262, 0.72]],
};
export const NEED: Record<Grow, number> = { tree: 5, lantern: 4, star: 4, bush: 3, flower: 3 };
export const GROUND = '<defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FC0E0"/><stop offset="1" stop-color="#FCE8BE"/></linearGradient><linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CCB7F"/><stop offset="1" stop-color="#4C9A63"/></linearGradient></defs><rect width="400" height="300" fill="url(#gs)"/><circle cx="322" cy="54" r="22" fill="#FFF1CC"/><circle cx="322" cy="54" r="38" fill="#FFF1CC" opacity=".35"/><path d="M52 62c-12 0-13-15-1-16 2-13 21-14 25-3 11-5 21 3 16 10 9 0 9 9 1 9zM196 44c-9 0-10-11-1-12 1-10 16-11 19-2 8-4 16 2 12 7 7 0 7 7 1 7z" fill="#fff" opacity=".85"/><path d="M0 176C70 146 130 166 200 156S330 146 400 170V300H0Z" fill="url(#gg)"/><path d="M176 300C186 262 236 246 210 214C198 198 190 184 200 160" fill="none" stroke="#EED9AC" stroke-width="13" stroke-linecap="round"/>';
/** Builds the picture. `counts` holds how many deeds of each kind the child has done. */
export function garden(counts: Record<Grow, number>) {
  let s = GROUND; const at: [number, string][] = [];
  for (const k of Object.keys(SPOTS) as Grow[]) SPOTS[k].forEach(([x, y, z], i) => { const have = counts[k] - i * NEED[k]; if (have > 0) at.push([y, `<g transform="translate(${x} ${y}) scale(${have >= NEED[k] ? z : z * 0.8})">${have >= NEED[k] ? SYMBOL[k] : SYMBOL.sprout}</g>`]); });
  at.sort((a, b) => a[0] - b[0]); for (const [, g] of at) s += g; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">${s}</svg>`;
}
