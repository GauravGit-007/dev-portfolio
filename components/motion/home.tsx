import Link from 'next/link';
import { education, jobs } from '@/lib/data/profile';
import { archiveProjects, mainProjects } from '@/lib/data/projects';
import { Ball } from './ball';
import { Eyes } from './eyes';
import { Scene } from './scenes';
import { Stretch } from './stretch';

const letters = (word: string) => word.split('').map((l, i) => <i key={i} style={{ '--i': i } as React.CSSProperties}>{l}</i>);

export function MotionHome() {
  return (
    <div className="motion">
      <section className="m-hero">
        <h1>
          <span className="sr-only">I build AI that watches, listens and plays.</span>
          <span aria-hidden="true">
            <span className="lead-in">I build AI that</span>
            <span className="act watches">{letters('watches')}<Eyes /></span>
            <span className="act listens">{letters('listens')}</span>
            <span className="act plays">{letters('& plays')}</span>
          </span>
        </h1>
        <p>I’m Gaurav Jha, an AI/ML engineer in Delhi. Scroll, and follow the ball.</p>
      </section>

      {mainProjects.map((p) => (
        <section key={p.slug} className="m-act" data-peg>
          <Link href={`/projects/${p.slug}`} aria-label={`${p.name}: ${p.line}`}>
            <div><h2>{letters(p.name)}</h2><p>{p.line}</p></div>
            <Scene slug={p.slug} />
          </Link>
        </section>
      ))}

      <section className="m-more" data-peg>
        <h2>And the experiments</h2>
        <ul>{archiveProjects.map((p) => <li key={p.slug}><Link href={`/projects/${p.slug}`}><Stretch text={p.name} /><span>{p.kind}</span></Link></li>)}</ul>
      </section>

      <section className="m-work" data-peg>
        <h2>Where I’ve been</h2>
        <div>
          {jobs.map((j) => <Link href="/experience" key={j.company}><h3>{j.role}</h3><p>{j.company}<br />{j.period}</p></Link>)}
          <Link href="/experience"><span className="medal-spin" aria-hidden="true">2</span><h3>{education.award}</h3><p>{education.awardNote}<br />{education.school}</p></Link>
        </div>
      </section>
      <Ball />
    </div>
  );
}
