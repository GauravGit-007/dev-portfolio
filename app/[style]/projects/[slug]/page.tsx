import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MotionProject } from '@/components/motion/project';
import { Clip } from '@/components/clip';
import { Sprite } from '@/components/sprite';
import { NotesLink } from '@/components/notes';
import { getProject, projects } from '@/lib/data/projects';
import { StyleId } from '@/lib/styles';

type Props = { params: { style: StyleId; slug: string } };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props) {
  const project = getProject(params.slug);
  return project ? { title: project.name, description: project.line } : {};
}

export default function ProjectPage({ params }: Props) {
  const project = getProject(params.slug);
  if (!project) notFound();
  if (params.style === 'desktop') return null; // shown as a window instead
  if (params.style === 'motion') return <MotionProject project={project} />;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <section className="band project-head" style={{ '--c': project.color } as React.CSSProperties}>
        <div className="wrap">
          <div>
            <p>{project.kind}, {project.year}</p>
            <h1>{project.name}</h1>
            <p className="lead">{project.line}</p>
            <div className="actions">
              {project.live && <a className="button" href={project.live}>Try it live</a>}
              <a className={project.live ? 'button quiet' : 'button'} href={project.repo}>Code on GitHub</a>
            </div>
          </div>
          <Sprite name={project.sprite} />
        </div>
      </section>

      <section className="band">
        <div className="wrap project-body">
          {project.media && <Clip media={project.media} />}
          <div className="split">
            <div className="prose">
              <p className="lead">{project.summary}</p>
              <h2>How it works</h2>
              <ul>{project.how.map((h) => <li key={h}>{h}</li>)}</ul>
              <NotesLink slug={project.slug} />
              {project.credit && <p className="credit">{project.credit}</p>}
            </div>
            <aside>
              {project.facts.length > 0 && (
                <dl className="facts">
                  {project.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
                </dl>
              )}
              {project.factsNote && <p className="note">{project.factsNote}</p>}
              <h2>Built with</h2>
              <p>{project.stack.join(', ')}</p>
            </aside>
          </div>
        </div>
      </section>

      <Link className="band next" href={`/projects/${next.slug}`} style={{ '--c': next.color } as React.CSSProperties}>
        <span className="wrap"><span>Next: {next.name}</span><Sprite name={next.sprite} /></span>
      </Link>
    </>
  );
}
