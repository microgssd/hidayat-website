import Scene from './Scene';
export default function Cover({ i, title }: { i: number; title: string }) { return <span className={`cover c${i}`}><span className="cv-s"><Scene n={i ? 'salah' : 'eid'} /></span><b>{title}</b></span>; }
