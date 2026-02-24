import { Container } from '@/components/container';
import { notFound } from 'next/navigation';

const blogPosts = [
  {
    slug: 'building-scalable-fastapi',
    title: 'Building Scalable FastAPI Applications',
    date: '2024-02-20',
    readingTime: 12,
    tags: ['FastAPI', 'Backend', 'Architecture'],
    content: `
## Introduction

FastAPI has become the go-to framework for building high-performance Python APIs. In this article, we'll explore architectural patterns that enable FastAPI applications to scale gracefully.

## Key Principles

### 1. Asynchronous-First Design

FastAPI is built on top of Starlette and uses async/await patterns by default. This allows handling thousands of concurrent connections efficiently.

\`\`\`python
from fastapi import FastAPI

app = FastAPI()

@app.get("/users/{user_id}")
async def get_user(user_id: int):
    user = await fetch_user_from_db(user_id)
    return user
\`\`\`

### 2. Dependency Injection

FastAPI's dependency injection system provides clean and testable code architecture.

\`\`\`python
async def get_db():
    db = Database()
    try:
        yield db
    finally:
        await db.close()

@app.get("/users")
async def list_users(db: Database = Depends(get_db)):
    return await db.query("SELECT * FROM users")
\`\`\`

### 3. Request Validation

Pydantic models provide automatic request validation and serialization.

\`\`\`python
from pydantic import BaseModel

class UserCreate(BaseModel):
    name: str
    email: str
    age: int

@app.post("/users")
async def create_user(user: UserCreate):
    return await db.insert_user(user)
\`\`\`

## Scaling Considerations

When scaling FastAPI applications, consider:
- Using connection pooling for databases
- Implementing caching strategies
- Load balancing across multiple instances
- Monitoring and observability

## Conclusion

FastAPI provides excellent foundations for building scalable applications. By following these patterns and principles, you can build production-ready systems efficiently.
    `
  },
  {
    slug: 'ml-model-deployment-production',
    title: 'ML Model Deployment in Production',
    date: '2024-01-15',
    readingTime: 15,
    tags: ['ML', 'DevOps', 'Production'],
    content: `
## Deploying ML Models

Deploying machine learning models to production requires careful consideration of multiple factors beyond just model performance.

## The Deployment Pipeline

A robust ML deployment pipeline includes:
- Model versioning
- A/B testing capabilities
- Monitoring and alerting
- Rollback procedures

## Model Serving

FastAPI combined with Docker provides excellent model serving capabilities. Here's a typical setup:

\`\`\`dockerfile
FROM python:3.11

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0"]
\`\`\`

## Monitoring

Continuous monitoring of model performance is critical in production environments.

## Best Practices

1. Version your models
2. Monitor for data drift
3. Implement gradual rollouts
4. Maintain historical predictions for auditing
5. Set up automated retraining pipelines

Successful ML deployment requires teamwork between data scientists and engineers.
    `
  }
];

export const dynamicParams = false;

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return { title: 'Not Found' };

  return {
    title: `${post.title} - Gaurav Jha`,
    description: post.title,
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) notFound();

  return (
    <div>
      <article>
        <section className="py-20 border-b border-border">
          <Container>
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground">
                <time>
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </time>
                <span>•</span>
                <span>{post.readingTime} min read</span>
              </div>
              <h1 className="text-5xl font-bold mb-6">{post.title}</h1>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full text-sm bg-muted text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section className="py-20">
          <Container>
            <div className="max-w-2xl prose prose-invert">
              <div
                className="text-foreground/80 space-y-4"
                dangerouslySetInnerHTML={{
                  __html: post.content
                    .split('\n\n')
                    .filter((p) => p.trim())
                    .map((p) => {
                      if (p.startsWith('## ')) {
                        return `<h2 className="text-2xl font-bold mt-8 mb-4">${p.slice(3)}</h2>`;
                      }
                      if (p.startsWith('### ')) {
                        return `<h3 className="text-xl font-bold mt-6 mb-3">${p.slice(4)}</h3>`;
                      }
                      if (p.startsWith('```')) {
                        return `<pre className="bg-muted rounded-lg p-4 overflow-x-auto mb-4"><code>${p.slice(3, -3)}</code></pre>`;
                      }
                      if (p.startsWith('- ')) {
                        return `<ul className="list-disc list-inside space-y-2 mb-4">${p
                          .split('\n')
                          .map((line) => `<li>${line.slice(2)}</li>`)
                          .join('')}</ul>`;
                      }
                      if (p.startsWith('1. ')) {
                        return `<ol className="list-decimal list-inside space-y-2 mb-4">${p
                          .split('\n')
                          .map((line) => `<li>${line.slice(3)}</li>`)
                          .join('')}</ol>`;
                      }
                      return `<p className="leading-relaxed mb-4">${p}</p>`;
                    })
                    .join('')
                }}
              />
            </div>
          </Container>
        </section>
      </article>
    </div>
  );
}
