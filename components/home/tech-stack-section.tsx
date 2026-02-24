import { Container } from '@/components/container';
import { SectionTitle } from '@/components/section-title';
import { skillsByCategory } from '@/lib/data/skills';

const categoryLabels: Record<string, string> = {
  backend: 'Backend',
  'ai-ml': 'AI/ML',
  automation: 'Automation',
  cloud: 'Cloud & DevOps',
  database: 'Databases',
  frontend: 'Frontend'
};

const categoryDescriptions: Record<string, string> = {
  backend: 'Core backend frameworks and languages',
  'ai-ml': 'Machine learning and AI libraries',
  automation: 'Workflow automation and task management',
  cloud: 'Cloud platforms and deployment tools',
  database: 'Database systems and caching',
  frontend: 'Web frontend technologies'
};

export function TechStackSection() {
  return (
    <section className="py-20 bg-muted/30">
      <Container>
        <SectionTitle subtitle="Technologies and frameworks I work with regularly">
          Tech Stack
        </SectionTitle>

        <div className="space-y-12">
          {Object.entries(categoryLabels).map(([key, label]) => {
            const skills = skillsByCategory[key as keyof typeof skillsByCategory];
            return (
              <div key={key}>
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-1">{label}</h3>
                  <p className="text-sm text-muted-foreground">
                    {categoryDescriptions[key]}
                  </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="border border-border rounded px-4 py-3 text-center text-sm font-medium hover:border-foreground/30 hover:bg-background transition-all"
                    >
                      {skill.name}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
