import Link from 'next/link';
import { Console } from '@/components/console';
import { Cartridge } from '@/components/cartridge';
import { Clip } from '@/components/clip';
import { archiveProjects, getProject, mainProjects } from '@/lib/data/projects';
import { jobs, toolbox } from '@/lib/data/profile';

const family = ['medusa', 'daredevil', 'sharingan'].map((slug) => getProject(slug)!);
const verbs: Record<string, string> = { medusa: 'It sees', daredevil: 'It hears', sharingan: 'It cuts' };
const shelf = [...mainProjects.filter((p) => !family.includes(p)), ...archiveProjects];

const finds = [
  { label: 'Sudden loud moments, the usual way', n: 21 },
  { label: 'Medusa, listening for long loud stretches', n: 46 },
  { label: 'Medusa, reading the health bar', n: 47 },
];

export default function Home() {
  return (
    <>
      <section className="band hero">
        <div className="wrap">
          <div className="hero-text">
            <h1>I build AI that watches, listens and plays.</h1>
            <p>
              I’m Gaurav Jha, an AI/ML engineer in Delhi. I make language models fit on small GPUs, give coding agents eyes and
              ears, and run game consoles in browser tabs.
            </p>
            <div className="actions">
              <Link href="/projects" className="button">See all projects</Link>
              <a href="/resume.pdf" className="button quiet">Resume</a>
            </div>
          </div>
          <Console />
        </div>
      </section>

      <section className="band night">
        <div className="wrap">
          <h2>Three tools that understand a game stream</h2>
          <p className="lead">I stream games, and I didn’t want to scrub through three hours of footage. So I taught the computer to do it.</p>
          <div className="family">
            {family.map((p) => (
              <article key={p.slug}>
                {p.media && <Clip media={p.media} />}
                <div>
                  <h3><Link href={`/projects/${p.slug}`}>{verbs[p.slug]}: {p.name}</Link></h3>
                  <p>{p.summary}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="finds">
            <h3>Boss fights found, out of 47</h3>
            {finds.map((f) => (
              <div className="find" key={f.n}>
                <span>{f.label}</span>
                <div className="track"><i style={{ width: `${(f.n / 47) * 100}%` }} /></div>
                <b>{f.n}</b>
              </div>
            ))}
            <p>Measured on two of my own streams, 4.5 hours in total. <Link href="/blog/finding-boss-fights">How I tested it</Link></p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>The rest of the shelf</h2>
          <div className="shelf">{shelf.map((p) => <Cartridge key={p.slug} project={p} />)}</div>
        </div>
      </section>

      <section className="band sky">
        <div className="wrap split">
          <div>
            <h2>What I work with</h2>
            <dl className="tools">
              {toolbox.map((t) => (
                <div key={t.name}><dt>{t.name}</dt><dd>{t.items.join(', ')}</dd></div>
              ))}
            </dl>
          </div>
          <div>
            <h2>Where I’ve worked</h2>
            {jobs.map((j) => (
              <div className="job-brief" key={j.company}>
                <h3>{j.role}</h3>
                <p>{j.company}<br />{j.period}</p>
              </div>
            ))}
            <Link href="/experience" className="button">Full experience</Link>
          </div>
        </div>
      </section>
    </>
  );
}
