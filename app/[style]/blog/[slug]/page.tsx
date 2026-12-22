import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts } from '@/lib/data/posts';
import { formatDate } from '@/lib/utils';

type Props = { params: { slug: string } };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props) {
  const post = posts.find((p) => p.slug === params.slug);
  return post ? { title: post.title } : {};
}

/** Headings, lists, fenced code and paragraphs: all the posts use. */
function renderText(text: string) {
  return text.trim().split(/\n{2,}/).map((block, i) => {
    if (block.startsWith('### ')) return <h3 key={i}>{block.slice(4)}</h3>;
    if (block.startsWith('## ')) return <h2 key={i}>{block.slice(3)}</h2>;
    const lines = block.split('\n');
    const at = lines.findIndex((l) => /^(- |\d+\. )/.test(l));
    if (at >= 0) {
      const List = lines[at].startsWith('- ') ? 'ul' : 'ol';
      return (
        <div key={i}>
          {at > 0 && <p>{lines.slice(0, at).join(' ')}</p>}
          <List>{lines.slice(at).map((l) => <li key={l}>{l.replace(/^(- |\d+\. )/, '')}</li>)}</List>
        </div>
      );
    }
    return <p key={i}>{block}</p>;
  });
}

export default function PostPage({ params }: Props) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <article>
      <header className="band page-head">
        <div className="wrap"><h1>{post.title}</h1><p>{formatDate(post.date)}</p></div>
      </header>
      <div className="band">
        <div className="wrap prose">
          {post.content.split('```').map((part, i) =>
            i % 2 ? <pre key={i}><code>{part.replace(/^\w*\n/, '')}</code></pre> : <div key={i}>{renderText(part)}</div>
          )}
          <p><Link href="/blog">All notes</Link></p>
        </div>
      </div>
    </article>
  );
}
