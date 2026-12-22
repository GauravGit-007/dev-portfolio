import Link from 'next/link';
import { projects } from '@/lib/data/projects';
import { hasScene, Scene } from './scenes';
import { Stretch } from './stretch';

export function MotionProjects() {
  return (
    <section className="m-index">
      <h1><Stretch text="Projects" /></h1>
      <ul>
        {projects.map((p) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`}>
              <strong>{p.name}</strong><span>{p.kind}</span>
              <div><p>{p.line}</p>{hasScene(p.slug) && <Scene slug={p.slug} />}</div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
