'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Kind, kinds, notes, period, problemCount, problemId } from '@/lib/data/notes';

/** Every problem on one page, grouped by project. The buttons narrow it to one kind. */
export function NotesIndex() {
  const [kind, setKind] = useState<Kind>();
  const shown = notes
    .map((note) => ({ note, problems: note.problems.filter((p) => !kind || p.kind === kind) }))
    .filter(({ problems }) => problems.length);
  const count = (k: Kind) => notes.reduce((n, note) => n + note.problems.filter((p) => p.kind === k).length, 0);

  return (
    <>
      <div className="log-kinds" role="group" aria-label="Kind of problem">
        <button type="button" aria-pressed={!kind} onClick={() => setKind(undefined)}>All <span>{problemCount}</span></button>
        {kinds.map((k) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>{k} <span>{count(k)}</span></button>)}
      </div>
      {shown.map(({ note, problems }) => (
        <section className="log-row" key={note.slug}>
          <div>
            <h2><Link href={`/blog/${note.slug}`}>{note.name}</Link></h2>
            <p>{period(note)}</p>
          </div>
          <ul>
            {problems.map((p) => <li key={p.title}><Link prefetch={false} className="log-link" href={`/blog/${note.slug}#${problemId(p)}`}>{p.title}</Link></li>)}
            {note.read && !kind && <li><Link prefetch={false} className="log-link" href={`/blog/${note.read.slug}`}>Long read: {note.read.title}</Link></li>}
          </ul>
        </section>
      ))}
    </>
  );
}
