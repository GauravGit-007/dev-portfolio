import Link from 'next/link';
import { PageHead } from '@/components/page-head';
import { StyleId } from '@/lib/styles';
import { posts } from '@/lib/data/posts';
import { formatDate } from '@/lib/utils';

export const metadata = { title: 'Notes', description: 'What I learned while building things.' };

export default function BlogPage({ params }: { params: { style: StyleId } }) {
  if (params.style === 'desktop') return null; // shown as a window instead
  return (
    <>
      <PageHead style={params.style} title="Notes" text="What I learned while building things." />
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
