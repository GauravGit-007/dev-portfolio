import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Problems } from '@/components/notes';
import { PageHead } from '@/components/page-head';
import { PostBody } from '@/components/post-body';
import { getNote, notes, period } from '@/lib/data/notes';
import { posts } from '@/lib/data/posts';
import { StyleId } from '@/lib/styles';
import { formatDate } from '@/lib/utils';

type Props = { params: { style: StyleId; slug: string } };

export const dynamicParams = false;
export const generateStaticParams = () => [...notes, ...posts].map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props) {
  const note = getNote(params.slug);
  if (note) return { title: `${note.name}: what went wrong`, description: note.text };
  const post = posts.find((p) => p.slug === params.slug);
  return post ? { title: post.title } : {};
}

export default function NotePage({ params }: Props) {
  const note = getNote(params.slug);
  const post = posts.find((p) => p.slug === params.slug);
  if (!note && !post) notFound();
  if (params.style === 'desktop') return null; // shown as a window instead

  if (note) {
    const older = notes[(notes.indexOf(note) + 1) % notes.length];
    return (
      <article>
        <PageHead style={params.style} title={note.name} text={note.text} />
        <div className="band">
          <div className="wrap">
            <p className="log-links">
              <span>{period(note)}</span>
              {note.project && <Link href={`/projects/${note.project}`}>The project</Link>}
              {note.read && <Link href={`/blog/${note.read.slug}`}>{note.read.title}</Link>}
            </p>
            <Problems note={note} />
            <p className="log-links"><Link href="/blog">All notes</Link><Link href={`/blog/${older.slug}`}>Next: {older.name}</Link></p>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article>
      <PageHead style={params.style} title={post!.title} text={formatDate(post!.date)} />
      <div className="band">
        <div className="wrap prose">
          <PostBody content={post!.content} />
          <p><Link href="/blog/medusa">Every problem in Medusa</Link></p>
          <p><Link href="/blog">All notes</Link></p>
        </div>
      </div>
    </article>
  );
}
