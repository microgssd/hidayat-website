'use client';
import { useRouter } from 'next/navigation';
export default function Jump({ label, value, options }: { label: string; value: string; options: string[][] }) { const r = useRouter(); return <label className="jump">{label}<select value={value} onChange={(e) => r.push(e.target.value)}>{options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>; }
