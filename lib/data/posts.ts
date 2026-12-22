export interface Post {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  content: string;
}

export const posts: Post[] = [
  {
    slug: 'finding-boss-fights',
    title: 'What 47 boss fights taught me about finding highlights',
    date: '2026-12-23',
    tags: ['Medusa', 'Audio', 'Computer vision'],
    content: `
Most highlight finders listen for a sudden loud moment. On my own streams that method missed more than half of the boss fights.

## The test

I used two Phantom Blade Zero streams, 2.5 and 2 hours long. The game's health bar gives every boss attempt exactly, 47 in total, so it served as the answer key.

- Sudden loud moments found 21 of 47
- Long loud stretches found 46 of 47
- Reading the health bar found all 47

## Why spikes fail

A spike needs a sudden jump. A boss fight is loud from start to end, so there is no jump inside it. The fix was to look for 15 seconds or more in the loudest 30% of the stream.

## What else I learned

- Compare loudness with the median of the surrounding 30 seconds. A z-score hides spikes when the background is loud and uneven.
- A frame with 100 or more characters on it was always a menu in these streams, never a fight.
- A visible weapon does not mean combat when the player always carries one.
- The best detector used no model at all. It reads four rows of pixels.

Two streams of one game is still a small test. The full numbers are in the Medusa repo, in docs/findings.md.
    `
  },
  {
    slug: 'building-scalable-fastapi',
    title: 'Building Scalable FastAPI Applications',
    date: '2024-02-20',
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
