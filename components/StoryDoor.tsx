import Link from 'next/link'; import Scene from './Scene';
export default function StoryDoor({ slug, href, name, hook }: { slug: string; href: string; name: string; hook: string }) {
  return <Link href={href} className="door"><span className="door-f"><span className="door-a"><Scene n={slug} /></span></span><b>{name}</b><span>{hook}</span></Link>;
}
