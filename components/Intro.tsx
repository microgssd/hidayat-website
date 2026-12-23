'use client';
import { useEffect, useRef, useState } from 'react';
import { makeIntro, at, END, TIME, PACE } from '@/lib/intro';
/** Plays once per visit. The script in the layout marks the page before the first paint, so nothing flashes; a tap or any key skips it. */
export default function Intro({ name, latin }: { name: string; latin: boolean }) {
  const [on, set] = useState(true); const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null), nm = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const root = document.documentElement, el = box.current, c = cv.current, ctx = c?.getContext('2d'); const end = () => { root.classList.remove('intro'); set(false); }; if (!root.classList.contains('intro') || !el || !c || !ctx) { end(); return; }
    try { sessionStorage.setItem('hidayat:intro', '1'); } catch { /* private mode */ }
    const draw = makeIntro(ctx), dpr = Math.min(2, devicePixelRatio || 1); let w = 0, h = 0, id = 0, last = 0, t = 0, skip = 0; const size = () => { w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }; size();
    const step = (now: number) => { t += last ? Math.min(0.05, (now - last) / 1000) : 0; last = now; /* a slow moment pauses it instead of skipping ahead */ const a = draw(w, h, t), p = at(t, TIME.name, 'soft'); Object.assign(nm.current!.style, { top: `${a.y}px`, fontSize: `${a.size}px`, opacity: String(p), transform: `translateY(${(1 - p) * 16}px)` });
      const o = skip ? Math.min(1, (now - skip) / 350) : at(t, TIME.out); el.style.opacity = String(1 - o); el.style.transform = `scale(${1 + 0.05 * o})`; if (o >= 1 || t >= END) return end(); id = requestAnimationFrame(step); };
    const tap = (e: Event) => { e.stopPropagation(); if (!skip && t < TIME.out[0] * PACE) skip = performance.now(); };
    id = requestAnimationFrame(step); el.addEventListener('pointerdown', tap); addEventListener('keydown', tap); addEventListener('resize', size); return () => { cancelAnimationFrame(id); el.removeEventListener('pointerdown', tap); removeEventListener('keydown', tap); removeEventListener('resize', size); };
  }, []);
  if (!on) return null;
  return <div className="intro-l" ref={box} aria-hidden="true"><canvas ref={cv} /><p ref={nm} className={latin ? 'lat' : undefined}>{name}</p></div>;
}
