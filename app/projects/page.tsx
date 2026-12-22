import { Cartridge } from '@/components/cartridge';
import { archiveProjects, mainProjects } from '@/lib/data/projects';

export const metadata = {
  title: 'Projects',
  description: 'AI tools, games, web apps and experiments by Gaurav Jha.',
};

export default function ProjectsPage() {
  return (
    <>
      <section className="band page-head">
        <div className="wrap">
          <h1>Pick a cartridge</h1>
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
