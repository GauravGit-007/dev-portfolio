import Link from 'next/link';
import { Clip } from '@/components/clip';
import { archiveProjects, getProject, mainProjects } from '@/lib/data/projects';
import { education, jobs, profile, toolbox } from '@/lib/data/profile';
import { Index } from './projects';

const shown = ['sharingan', 'medusa', 'daredevil', 'pookie-boy-advance'].map((slug) => getProject(slug)!);
const rest = [...mainProjects.filter((p) => !shown.includes(p)), ...archiveProjects.slice(0, 2)];

export function UniverseHome() {
  return (
    <>
      <section className="u-hero">
        <div className="wrap">
          <h1>I build AI that watches, listens and plays.</h1>
          <div>
            <p>I’m {profile.name}, an {profile.role} in Delhi. I make language models fit on small GPUs, give coding agents eyes and ears, and run game consoles in browser tabs.</p>
            <div className="actions">
              <Link href="/projects" className="button">See projects</Link>
              <a href="/resume.pdf" className="button quiet">Resume</a>
            </div>
          </div>
        </div>
      </section>

      <section className="band u-work">
        <div className="wrap">
          <h2>Selected work</h2>
          <div className="u-grid">
            {shown.map((p) => (
              <article key={p.slug} className={`w-${p.slug}`}>
                {p.media && <Clip media={p.media} bare />}
                <h3><Link href={`/projects/${p.slug}`}>{p.name}</Link></h3>
                <p>{p.line}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>More projects</h2>
          <Index projects={rest} />
          <p className="u-all"><Link href="/projects">All {mainProjects.length + archiveProjects.length} projects</Link></p>
        </div>
      </section>

      <section className="band sky">
        <div className="wrap u-about">
          <div>
            <h2>Experience</h2>
            {jobs.map((j) => (
              <div className="u-job" key={j.company}><h3>{j.role}</h3><p>{j.company}</p><p>{j.period}</p></div>
            ))}
            <div className="u-job"><h3>{education.award}</h3><p>{education.degree}, {education.school}. {education.awardNote}</p><p>{education.period}</p></div>
            <p className="u-all"><Link href="/experience">Full experience</Link></p>
          </div>
          <div>
            <h2>Tools</h2>
            <dl className="tools">
              {toolbox.map((t) => <div key={t.name}><dt>{t.name}</dt><dd>{t.items.join(', ')}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
