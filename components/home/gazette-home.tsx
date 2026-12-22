import Link from 'next/link';
import { Clip } from '@/components/clip';
import { education, jobs, profile, toolbox } from '@/lib/data/profile';
import { archiveProjects, getProject } from '@/lib/data/projects';

const headlines: Record<string, string> = {
  medusa: 'Listening finds 46 of 47 boss fights',
  turboquant: 'Model memory cut by almost half',
  'bharat-samvidhan-ai': 'The Constitution now answers questions',
  sharingan: 'Clipper learns to watch the screen',
  daredevil: 'A voice is heard beneath the battle',
  'pookie-boy-advance': 'Handheld console moves into a browser tab',
  'nolan-video-automation': 'Script goes in, film comes out',
  'cine-emoji': 'Name the film, says the machine',
  udaan: 'Routes and fares share one page',
};

function Story({ slug, picture, long }: { slug: string; picture?: boolean; long?: boolean }) {
  const project = getProject(slug)!;
  return (
    <article className="story">
      {picture && project.media && <Clip media={project.media} />}
      <h3><Link href={`/projects/${slug}`}>{headlines[slug]}</Link></h3>
      <p>{long ? project.summary : project.line} <Link href={`/projects/${slug}`}>{project.name}</Link></p>
    </article>
  );
}

export function GazetteHome() {
  const lead = getProject('medusa')!;
  return (
    <div className="band paper">
      <div className="wrap">
        <header className="masthead">
          <p>{profile.place}</p>
          <h1>The Gaurav Gazette</h1>
          <p>AI, games and code</p>
        </header>
        <p className="strapline">Gaurav Jha, AI/ML engineer, builds AI that watches, listens and plays.</p>

        <section className="front">
          <article className="story lead-story">
            <h2><Link href="/projects/medusa">{headlines.medusa}</Link></h2>
            {lead.media && <Clip media={lead.media} />}
            <div className="columns">
              <p>
                Most highlight finders wait for a sudden loud moment. On two game streams, 4.5 hours in all, that method found
                only 21 of 47 boss fights. Medusa listened for long loud stretches instead, and found 46.
              </p>
              <p>Reading the game’s own health bar found all 47, and needed no AI model. <Link href="/blog/finding-boss-fights">The full test</Link></p>
              <p>{lead.summary} <Link href="/projects/medusa">Medusa</Link></p>
            </div>
          </article>
          <div className="side">
            <Story slug="turboquant" long />
            <Story slug="bharat-samvidhan-ai" long />
          </div>
        </section>

        <section className="row"><Story slug="sharingan" picture /><Story slug="daredevil" picture /><Story slug="pookie-boy-advance" picture /></section>
        <section className="row"><Story slug="nolan-video-automation" /><Story slug="cine-emoji" /><Story slug="udaan" /></section>

        <section>
          <h2 className="rubric">Small notices</h2>
          <div className="notices">
            {archiveProjects.map((p) => (
              <p key={p.slug}><Link href={`/projects/${p.slug}`}>{p.name}</Link> {p.line}</p>
            ))}
          </div>
        </section>

        <section>
          <h2 className="rubric">Appointments</h2>
          <div className="row plain">
            {jobs.map((j) => (
              <article className="story" key={j.company}><h3>{j.role}</h3><p>{j.company}. {j.period}. <Link href="/experience">Read more</Link></p></article>
            ))}
            <article className="story"><h3>Silver medal in Computer Science</h3><p>{education.school}. {education.period}. CGPA {education.cgpa}.</p></article>
          </div>
        </section>

        <section>
          <h2 className="rubric">Tools of the trade</h2>
          <div className="notices">{toolbox.map((t) => <p key={t.name}><b>{t.name}</b> {t.items.join(', ')}</p>)}</div>
        </section>
      </div>
    </div>
  );
}
