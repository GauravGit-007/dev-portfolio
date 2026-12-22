import Link from 'next/link';
import { archiveProjects, mainProjects } from '@/lib/data/projects';
import { Project } from '@/lib/types';

/** Projects as a plain list: name, what it does, year. */
export const Index = ({ projects }: { projects: Project[] }) => (
  <ul className="u-index">
    {projects.map((p) => (
      <li key={p.slug}><Link href={`/projects/${p.slug}`} className="u-row"><strong>{p.name}</strong><span>{p.line}</span><time>{p.year}</time></Link></li>
    ))}
  </ul>
);

export const UniverseProjects = () => (
  <>
    <section className="band page-head"><div className="wrap"><h1>Projects</h1><p>Everything I’ve built that’s worth opening.</p></div></section>
    <section className="band"><div className="wrap"><Index projects={mainProjects} /></div></section>
    <section className="band sky"><div className="wrap"><h2>Experiments and earlier work</h2><Index projects={archiveProjects} /></div></section>
  </>
);
