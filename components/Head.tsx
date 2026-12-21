import Girih from './Girih';
export default function Head({ title, intro, angle = 67.5, children }: { title: string; intro?: string; angle?: number; children?: React.ReactNode }) {
  return <div className="head"><Girih angle={angle} from={angle > 50 ? angle - 28 : angle + 24} size={88} /><div className="head-in"><h1>{title}</h1>{intro && <p>{intro}</p>}{children}</div></div>;
}
