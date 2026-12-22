import Link from 'next/link';
import { Console } from '@/components/console';
import { Sections } from './sections';

export function ConsoleHome() {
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
      <Sections />
    </>
  );
}
