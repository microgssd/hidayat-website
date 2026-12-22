/** The moon as it looks on a day of the Hijri month, north of the equator. */
export default function Moon({ d, size = 24 }: { d: number; size?: number }) {
  const p = Math.min(0.995, (d - 0.3) / 29.53), k = Math.cos(2 * Math.PI * p), rx = (Math.abs(k) * 10).toFixed(2), wax = p < 0.5 ? 1 : 0, back = k > 0 ? 1 - wax : wax;
  return <svg width={size} height={size} viewBox="0 0 24 24" className="moon-i" aria-hidden="true"><circle cx="12" cy="12" r="10.500" className="mo-d" /><path d={`M12 2A10 10 0 0 ${wax} 12 22A${rx} 10 0 0 ${back} 12 2Z`} className="mo-l" /></svg>;
}
