import Link from 'next/link';
import { StarMap } from '@/components/star-map';
import { constellations } from '@/lib/data/constellations';
import { jobs, toolbox } from '@/lib/data/profile';
import { getProject } from '@/lib/data/projects';

export function AtlasHome() {
  return (
    <>
      <section className="band sky-hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>I build AI that watches, listens and plays.</h1>
            <p>I’m Gaurav Jha, an AI/ML engineer in Delhi. Each star is something I’ve made. Drag the sky to turn it, and choose a star to visit.</p>
            <div className="actions">
              <Link href="/projects" className="button">See all projects</Link>
              <a href="/resume.pdf" className="button quiet">Resume</a>
            </div>
          </div>
          <StarMap />
        </div>
      </section>

      <section className="band chart">
        <div className="wrap">
          <h2>The constellations</h2>
          <div className="catalogue">
            {constellations.map((c) => (
              <div key={c.name}>
                <h3>{c.name}</h3>
                <p>{c.about}</p>
                <ul>
                  {c.slugs.map((slug) => {
                    const p = getProject(slug)!;
                    return <li key={slug}><Link href={`/projects/${slug}`}>{p.name}</Link><span>{p.line}</span></li>;
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Instruments</h2>
            <dl className="tools">{toolbox.map((t) => <div key={t.name}><dt>{t.name}</dt><dd>{t.items.join(', ')}</dd></div>)}</dl>
          </div>
          <div>
            <h2>Where I’ve worked</h2>
            {jobs.map((j) => <div className="job-brief" key={j.company}><h3>{j.role}</h3><p>{j.company}<br />{j.period}</p></div>)}
            <Link href="/experience" className="button">Full experience</Link>
          </div>
        </div>
      </section>
    </>
  );
}
