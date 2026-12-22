import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHead } from '@/components/page-head';
import { PostBody } from '@/components/post-body';
import { posts } from '@/lib/data/posts';
import { StyleId } from '@/lib/styles';
import { formatDate } from '@/lib/utils';

type Props = { params: { style: StyleId; slug: string } };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props) {
  const post = posts.find((p) => p.slug === params.slug);
  return post ? { title: post.title } : {};
}

export default function PostPage({ params }: Props) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();
  if (params.style === 'desktop') return null; // shown as a window instead

  return (
    <article>
      <PageHead style={params.style} title={post.title} text={formatDate(post.date)} />
      <div className="band">
        <div className="wrap prose">
          <PostBody content={post.content} />
          <p><Link href="/blog">All notes</Link></p>
        </div>
      </div>
    </article>
  );
}
