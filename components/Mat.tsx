import { mat, type MatPos } from '@/lib/mat';
export default function Mat({ p, label }: { p: MatPos; label: string }) { return <div className="mat" role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: mat(p) }} />; }
