import Link from 'next/link';
import { Headline } from '@/components/headline';
import { problemCount } from '@/lib/data/notes';
import { jobs } from '@/lib/data/profile';
import { projects } from '@/lib/data/projects';
import { Sections } from './sections';

const signs = [
  { href: '/projects', label: 'Projects', count: projects.length },
  { href: '/experience', label: 'Experience', count: jobs.length },
  { href: '/blog', label: 'Notes', count: problemCount },
  { href: '/contact', label: 'Contact' },
];

export function RoadHome() {
  return (
    <>
      <section className="road-hero" data-scene-fit>
        <div className="wrap">
          <div>
            <Headline />
            <p>I’m Gaurav Jha, an AI/ML engineer in Delhi. Pick a place and I’ll drive you there.</p>
          </div>
          <ul className="road-sign">
            {signs.map((s) => (
              <li key={s.href}><Link href={s.href}><span>{s.label}</span>{s.count && <b>{s.count}</b>}</Link></li>
            ))}
          </ul>
        </div>
      </section>
      <Sections />
    </>
  );
}
