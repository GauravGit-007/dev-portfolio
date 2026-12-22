import Link from 'next/link';
import { projects } from '@/lib/data/projects';
import { Project } from '@/lib/types';
import { Clip } from '../clip';
import { NotesLink } from '../notes';
import { hasScene, Scene } from './scenes';
import { Stretch } from './stretch';

export function MotionProject({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="m-project">
      <header>
        <h1><Stretch text={project.name} /></h1>
        <div>
          <div>
            <p>{project.summary}</p>
            <div className="actions">
              {project.live && <a className="button" href={project.live}>Try it live</a>}
              <a className={project.live ? 'button quiet' : 'button'} href={project.repo}>Code on GitHub</a>
            </div>
          </div>
          {hasScene(project.slug) && <Scene slug={project.slug} />}
        </div>
      </header>
      {project.facts.length > 0 && (
        <section className="m-facts">
          <dl>{project.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
          {project.factsNote && <p>{project.factsNote}</p>}
        </section>
      )}
      <section className="m-how">
        <h2>How it works</h2>
        <ol>{project.how.map((h) => <li key={h}>{h}</li>)}</ol>
        {project.media && <Clip media={project.media} />}
        <p><b>Built with</b> {project.stack.join(', ')}</p>
        <NotesLink slug={project.slug} />
        {project.credit && <p>{project.credit}</p>}
      </section>
      <Link href={`/projects/${next.slug}`} className="m-next"><span>Next</span><Stretch text={next.name} /></Link>
    </article>
  );
}
