import { MotionProjects } from '@/components/motion/projects';
import { UniverseProjects } from '@/components/universe/projects';
import { Cartridge } from '@/components/cartridge';
import { archiveProjects, mainProjects } from '@/lib/data/projects';
import { StyleId } from '@/lib/styles';

export const metadata = {
  title: 'Projects',
  description: 'AI tools, games, web apps and experiments by Gaurav Jha.',
};

const headings: Record<StyleId, string> = {
  home: 'Projects',
  console: 'Pick a cartridge',
  road: 'Pick a stop',
  desktop: 'Projects',
  motion: 'Projects',
};

export default function ProjectsPage({ params }: { params: { style: StyleId } }) {
  if (params.style === 'desktop') return null; // shown as a window instead
  if (params.style === 'motion') return <MotionProjects />;
  if (params.style === 'home') return <UniverseProjects />;

  return (
    <>
      <section className="band page-head">
        <div className="wrap">
          <h1>{headings[params.style]}</h1>
          <p>Everything I’ve built that’s worth opening.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap"><div className="shelf">{mainProjects.map((p) => <Cartridge key={p.slug} project={p} />)}</div></div>
      </section>
      <section className="band sky">
        <div className="wrap">
          <h2>Experiments and earlier work</h2>
          <div className="shelf">{archiveProjects.map((p) => <Cartridge key={p.slug} project={p} />)}</div>
        </div>
      </section>
    </>
  );
}
