import { Container } from '@/components/container';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { projects, caseStudies } from '@/lib/data/projects';
import { Github, ExternalLink } from 'lucide-react';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return { title: 'Not Found' };

  return {
    title: `${project.name} - Gaurav Jha`,
    description: project.description,
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const caseStudy = caseStudies.find((cs) => cs.slug === params.slug);
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) notFound();
  const content = caseStudy || project;

  return (
    <div>
      <section className="py-20 border-b border-border">
        <Container>
          <div className="max-w-3xl">
            <div className="mb-6">
              <Badge>{project.category === 'ai-ml' ? 'AI/ML' : project.category.replace('-', ' ').toUpperCase()}</Badge>
            </div>
            <h1 className="text-5xl font-bold mb-4">{project.name}</h1>
            <p className="text-xl text-muted-foreground">{project.tagline}</p>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="max-w-3xl space-y-16">
            {caseStudy && (
              <>
                <div>
                  <h2 className="text-2xl font-bold mb-4">Problem Statement</h2>
                  <p className="text-foreground/80 leading-relaxed">{caseStudy.problemStatement}</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Solution</h2>
                  <p className="text-foreground/80 leading-relaxed">{caseStudy.solution}</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Technical Implementation</h2>
                  <ul className="space-y-3">
                    {caseStudy.technicalDetails.map((detail, index) => (
                      <li key={index} className="text-foreground/80 leading-relaxed">
                        <span className="font-medium">{index + 1}.</span> {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">Key Metrics</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {caseStudy.metrics.map((metric, index) => (
                      <div key={index} className="border border-border rounded-lg p-4">
                        <div className="text-2xl font-bold mb-1">{metric.value}</div>
                        <div className="text-sm text-muted-foreground">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div>
              <h2 className="text-2xl font-bold mb-4">Overview</h2>
              <p className="text-foreground/80 leading-relaxed">{project.longDescription}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Impact</h2>
              <ul className="space-y-2">
                {project.impact.map((item, index) => (
                  <li key={index} className="text-foreground/80 flex items-start">
                    <span className="mr-3 mt-1 inline-block w-2 h-2 bg-foreground rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Architecture</h2>
              <div className="border border-border rounded-lg p-6 bg-muted/30 font-mono text-sm text-foreground/80 leading-relaxed overflow-x-auto">
                <p>{project.architecture}</p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Challenges</h2>
              <ul className="space-y-2">
                {project.challenges.map((challenge, index) => (
                  <li key={index} className="text-foreground/80 flex items-start">
                    <span className="mr-3 mt-1 inline-block w-2 h-2 bg-foreground rounded-full" />
                    {challenge}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Results</h2>
              <ul className="space-y-2">
                {project.results.map((result, index) => (
                  <li key={index} className="text-foreground/80 flex items-start">
                    <span className="mr-3 mt-1 inline-block w-2 h-2 bg-foreground rounded-full" />
                    {result}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4">Tech Stack</h2>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-8 border-t border-border">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline">
                  <Github className="w-4 h-4 mr-2" />
                  View on GitHub
                </Button>
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
