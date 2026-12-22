import { useId } from 'react';
import { scene } from '@/lib/scene';
export default function Scene({ n, className = '', label, low }: { n: string; className?: string; label?: string; low?: boolean }) {
  const id = 's' + useId().replace(/[^\w]/g, ''); return <svg className={`scene ${className}`} viewBox={low ? '0 34 400 266' : '0 0 400 300'} preserveAspectRatio="xMidYMid slice" {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })} dangerouslySetInnerHTML={{ __html: scene(n, id) }} />;
}
