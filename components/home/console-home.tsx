import Link from 'next/link';
import { Console } from '@/components/console';
import { Headline } from '@/components/headline';
import { Sections } from './sections';

export function ConsoleHome() {
  return (
    <>
      <section className="band hero">
        <div className="wrap">
          <div className="hero-text">
            <Headline />
            <p>
              I’m Gaurav Jha, an AI/ML engineer in Delhi. I work with vision, speech and language models, and turn
              them into tools people can use.
            </p>
            <div className="actions">
              <Link href="/projects" className="button">See all projects</Link>
              <a href="/resume.pdf" className="button quiet">Resume</a>
            </div>
          </div>
          <Console />
        </div>
      </section>
      <Sections />
    </>
  );
}
