import { Container } from '@/components/container';
import { SectionTitle } from '@/components/section-title';
import { Code2, Layers, Zap, ShieldCheck, Server, GitBranch } from 'lucide-react';

const principles = [
  {
    icon: Server,
    title: 'Backend-First Design',
    description: 'Building robust APIs and services that form the foundation of scalable applications.'
  },
  {
    icon: Layers,
    title: 'API-Driven Architecture',
    description: 'Creating well-documented RESTful APIs that enable seamless integration and extensibility.'
  },
  {
    icon: GitBranch,
    title: 'Microservices When Justified',
    description: 'Adopting microservices architecture where it adds value, not as default.'
  },
  {
    icon: Code2,
    title: 'Clean Separation of Concerns',
    description: 'Writing maintainable code with clear boundaries and single responsibilities.'
  },
  {
    icon: ShieldCheck,
    title: 'Production-Ready Deployments',
    description: 'Building systems with monitoring, logging, and error handling from day one.'
  },
  {
    icon: Zap,
    title: 'Automation-First Mindset',
    description: 'Automating repetitive tasks and building workflows that scale effortlessly.'
  }
];

export function PhilosophySection() {
  return (
    <section className="py-20">
      <Container>
        <SectionTitle subtitle="Core principles that guide my engineering decisions">
          Architecture Philosophy
        </SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {principles.map((principle, index) => (
            <div
              key={index}
              className="border border-border rounded-lg p-6 hover:border-foreground/20 transition-all"
            >
              <principle.icon className="w-8 h-8 mb-4 text-foreground/80" />
              <h3 className="font-semibold text-lg mb-2">{principle.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
