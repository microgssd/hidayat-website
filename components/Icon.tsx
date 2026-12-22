const P: Record<string, string> = {
  play: 'M8 5v14l11-7z', pause: 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z', mark: 'M7 4h10v16l-5-4-5 4z', share: 'M12 15V4m0 0L8 8m4-4 4 4M5 13v6h14v-6', menu: 'M4 7h16M4 12h16M4 17h16', close: 'M6 6l12 12M18 6 6 18',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4', search: 'M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm4.5 10.5L20 20', globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', user: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 20c1-4 4-5.5 8-5.5S19 16 20 20',
  home: 'M4 20v-8.5C4 7 9 6 12 3c3 3 8 4 8 8.5V20h-5v-5a3 3 0 0 0-6 0v5z', quran: 'M12 7c-2-2-5-2.500-8-2v13c3-.5 6 0 8 2 2-2 5-2.500 8-2V5c-3-.5-6 0-8 2zm0 0v13', clock: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2', dua: 'M11 20c-4 0-6-3-6-7l1-7c.2-1.500 2-1.500 2 0v6m3 8V9c0-1.500-2.500-1.500-3 0m5 11c4 0 6-3 6-7l-1-7c-.2-1.500-2-1.500-2 0v6m-3 8V9c0-1.500 2.500-1.500 3 0', ask: 'M5 5h14v11h-7l-4 4v-4H5z', check: 'M5 12.500l4.500 4.500L19 7.500', next: 'M9 5l7 7-7 7', copy: 'M9 9h10v10H9zM5 15V5h10',
};
const FILL = new Set(['play', 'pause']);
export default function Icon({ n, size = 20, on }: { n: string; size?: number; on?: boolean }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={FILL.has(n) || on ? 'currentColor' : 'none'} stroke={FILL.has(n) ? 'none' : 'currentColor'} strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={n === 'next' ? 'flip' : undefined}><path d={P[n]} /></svg>;
}
