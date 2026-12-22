import Scene from './Scene'; import { Medal } from './Glyph';
/** Page opening: a full picture, with the title resting on it. */
export default function Head({ title, intro, scene = 'names', icon, children }: { title: string; intro?: string; scene?: string; icon?: string; angle?: number; children?: React.ReactNode }) {
  return <div className="head"><Scene n={scene} low={scene !== 'names'} /><div className="head-in">{icon && <Medal n={icon} size={64} />}<h1>{title}</h1>{intro && <p>{intro}</p>}{children}</div></div>;
}
