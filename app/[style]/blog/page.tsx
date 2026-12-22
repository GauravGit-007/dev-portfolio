import { NotesIndex } from '@/components/notes-index';
import { PageHead } from '@/components/page-head';
import { notes, problemCount } from '@/lib/data/notes';
import { StyleId } from '@/lib/styles';

const text = `${problemCount} problems from ${notes.length} projects: what broke, why, and what fixed it.`;

export const metadata = { title: 'Notes', description: text };

export default function BlogPage({ params }: { params: { style: StyleId } }) {
  if (params.style === 'desktop') return null; // shown as a window instead
  return (
    <>
      <PageHead style={params.style} title="Notes" text={text} />
      <section className="band">
        <div className="wrap">
          <NotesIndex />
          <p className="log-end">Every entry links to the commit or file it comes from. Projects I uploaded in one go, with no record of what broke, aren’t listed.</p>
        </div>
      </section>
    </>
  );
}
