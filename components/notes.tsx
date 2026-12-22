import Link from 'next/link';
import { getNote, Note, problemId, sourceLink } from '@/lib/data/notes';
import { formatDate } from '@/lib/utils';

/** Every problem in one project: what went wrong, why, and what fixed it. */
export const Problems = ({ note }: { note: Note }) => (
  <>
    {note.problems.map((p) => {
      const source = sourceLink(note, p);
      return (
        <section className="problem" id={problemId(p)} key={p.title}>
          <div>
            <h2>{p.title}</h2>
            <p><time dateTime={p.date}>{formatDate(p.date)}</time><a href={source.href}>{source.label}</a></p>
          </div>
          <dl>
            <div><dt>Problem</dt><dd>{p.wrong}</dd></div>
            {p.why && <div><dt>Cause</dt><dd>{p.why}</dd></div>}
            <div><dt>{p.open ? 'Still open' : 'Fix'}</dt><dd>{p.fix}</dd></div>
          </dl>
        </section>
      );
    })}
  </>
);

/** From a project to its notes. */
export function NotesLink({ slug }: { slug: string }) {
  const note = getNote(slug);
  return note ? <p><Link href={`/blog/${slug}`}>What went wrong along the way: {note.problems.length} problems</Link></p> : null;
}
