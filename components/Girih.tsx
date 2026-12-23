'use client';
import { useEffect, useId, useRef } from 'react';
import { CELL, girih } from '@/lib/girih';
/** Strapwork background. With `from`, the pattern opens from one contact angle to another when it appears. */
export default function Girih({ angle = 67.5, from, size = 96, className = '' }: { angle?: number; from?: number; size?: number; className?: string }) {
  const id = useId().replace(/[^\w]/g, ''); const a = useRef<SVGPathElement>(null), b = useRef<SVGPathElement>(null);
  useEffect(() => {
    if (from === undefined || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let f = 0; const t0 = performance.now(), ms = 2600;
    const step = (t: number) => { const x = Math.min(1, (t - t0) / ms), e = 1 - (1 - x) ** 4, d = girih(from + (angle - from) * e); a.current?.setAttribute('d', d); b.current?.setAttribute('d', d); if (x < 1) f = requestAnimationFrame(step); };
    f = requestAnimationFrame(step); return () => cancelAnimationFrame(f);
  }, [angle, from]);
  const d = girih(angle);
  return <svg className={`girih ${className}`} aria-hidden="true" focusable="false"><defs><pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse" viewBox={`0 0 ${CELL} ${CELL}`}><path ref={a} d={d} className="g-band" /><path ref={b} d={d} className="g-core" /></pattern></defs><rect width="100%" height="100%" fill={`url(#${id})`} /></svg>;
}
