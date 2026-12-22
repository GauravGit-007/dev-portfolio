import Link from 'next/link';
import { posts } from '@/lib/data/posts';
import { formatDate } from '@/lib/utils';

export const metadata = { title: 'Notes', description: 'What I learned while building things.' };

export default function BlogPage() {
  return (
    <>
      <section className="band page-head">
        <div className="wrap"><h1>Notes</h1><p>What I learned while building things.</p></div>
      </section>
      <section className="band">
        <div className="wrap">
          {posts.map((p) => (
            <article className="post-row" key={p.slug}>
              <time dateTime={p.date}>{formatDate(p.date)}</time>
              <div><h2><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2><p>{p.tags.join(', ')}</p></div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
