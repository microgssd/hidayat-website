import Link from 'next/link';
import type { ReactNode } from 'react';
import Glyph, { Medal } from './Glyph';
/** Section heading: icon, title, one line about it, and an optional link, closed by a gilded rule. */
export function Title({ icon, children, sub, href, more, tone }: { icon: string; children: ReactNode; sub?: string; href?: string; more?: string; tone?: number }) {
  return <div className="ti"><Medal n={icon} tone={tone} /><div className="ti-t"><h2>{children}</h2>{sub && <p>{sub}</p>}</div>{href && <Link href={href} className="ti-m">{more}</Link>}<i className="rule" aria-hidden="true" /></div>;
}
export const Tile = ({ href, icon, name, text, tone, cur }: { href: string; icon: string; name: string; text?: string; tone?: number; cur?: boolean }) => <Link href={href} className="tile" aria-current={cur ? 'page' : undefined}><Medal n={icon} size={52} tone={tone} /><span><b>{name}</b>{text && <span>{text}</span>}</span></Link>;
export { Glyph, Medal };
