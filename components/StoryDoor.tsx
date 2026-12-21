import Link from 'next/link';
import Girih from './Girih';
import { archPolygon } from '@/lib/girih';
const ARCH = archPolygon(40, 14); const ANG = [67.5, 30, 58, 45, 72, 38, 52, 62, 25, 48];
export default function StoryDoor({ i, href, name, hook }: { i: number; href: string; name: string; hook: string }) {
  return <Link href={href} className={`door d${i % 5}`}><span className="door-a" style={{ clipPath: ARCH }}><Girih angle={ANG[i % 10]} size={62} /></span><b>{name}</b><span>{hook}</span></Link>;
}
