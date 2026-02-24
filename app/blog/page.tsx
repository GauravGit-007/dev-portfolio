import { Container } from '@/components/container';
import { SectionTitle } from '@/components/section-title';
import Link from 'next/link';

const blogPosts = [
  {
    slug: 'scaling-fastapi-microservices',
    title: 'Scaling FastAPI Microservices for Production',
    excerpt: 'Architectural patterns and best practices for building high-performance, containerized FastAPI services.',
    date: '2024-02-20',
    readingTime: 12,
    tags: ['FastAPI', 'Microservices', 'Docker']
  },
  {
    slug: 'automating-video-pipelines',
    title: 'Automating Video Generative AI Pipelines',
    excerpt: 'Deep dive into orchestrating multi-model AI workflows for prompt-to-video automation using n8n and Python.',
    date: '2024-01-15',
    readingTime: 15,
    tags: ['Generative AI', 'n8n', 'Automation']
  },
  {
    slug: 'ml-trading-systems-lessons',
    title: 'Building ML Trading Systems: Lessons Learned',
    excerpt: 'Exploring feature engineering and time-series model deployment for real-time market prediction.',
    date: '2023-12-10',
    readingTime: 10,
    tags: ['Machine Learning', 'Trading', 'Python']
  }
];

export const metadata = {
  title: 'Blog - Gaurav Jha',
  description: 'Technical articles on backend engineering, machine learning, and system design.'
};

export default function BlogPage() {
  return (
    <div>
      <section className="py-20 border-b border-border">
        <Container>
          <SectionTitle subtitle="Technical articles and deep dives">
            Blog
          </SectionTitle>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="max-w-3xl space-y-8">
            {blogPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <article className="border border-border rounded-lg p-6 hover:border-foreground/30 hover:bg-muted/30 transition-all group cursor-pointer">
                  <div className="flex items-start justify-between mb-3">
                    <time className="text-sm text-muted-foreground">
                      {new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </time>
                    <span className="text-sm text-muted-foreground">{post.readingTime} min read</span>
                  </div>

                  <h3 className="text-xl font-bold mb-2 group-hover:text-foreground/90">
                    {post.title}
                  </h3>

                  <p className="text-foreground/80 mb-4">{post.excerpt}</p>

                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 rounded text-xs bg-muted text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
