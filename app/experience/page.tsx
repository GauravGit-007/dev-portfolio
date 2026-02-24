import { Container } from '@/components/container';
import { SectionTitle } from '@/components/section-title';

const experiences = [
  {
    role: 'Data Science Intern',
    company: 'Xcrino Business Solutions, Delhi',
    period: 'Aug 2025 - Present',
    description: 'Developing AI-driven trading systems and automation pipelines. Focus on ML model inference, analytics, and workflow orchestration.',
    highlights: [
      'Built Harvest Signal: AI-driven trading signal system (74% accuracy) on NASDAQ data.',
      'Developed Glimsbyte: Prompt-to-video automation on Azure architecture.',
      'Orchestrated multiple AI models using n8n workflows for enterprise automation.',
      'Consolidated Flask microservices into unified FastAPI backends for better performance.'
    ]
  }
];

export const metadata = {
  title: 'Experience - Gaurav Jha',
  description: 'Professional experience as a Data Science Intern specializing in AI/ML and Backend systems.'
};

export default function ExperiencePage() {
  return (
    <div>
      <section className="py-20 border-b border-border">
        <Container>
          <SectionTitle subtitle="Professional journey building scalable systems">
            Experience
          </SectionTitle>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="max-w-3xl space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="border-l-2 border-border pl-6 pb-6">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-bold">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                  </div>
                  <span className="text-sm text-muted-foreground whitespace-nowrap ml-4">
                    {exp.period}
                  </span>
                </div>

                <p className="text-foreground/80 mb-4 mt-2">{exp.description}</p>

                <div className="space-y-2">
                  {exp.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="inline-block w-1.5 h-1.5 bg-foreground rounded-full mt-2 flex-shrink-0" />
                      <p className="text-foreground/70">{highlight}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 border-t border-border bg-muted/30">
        <Container>
          <SectionTitle subtitle="Formal qualifications and certifications">
            Education
          </SectionTitle>

          <div className="max-w-3xl space-y-8">
            <div className="border border-border rounded-lg p-6">
              <h3 className="text-lg font-bold mb-2">B.Tech in Computer Science and Engineering</h3>
              <p className="text-muted-foreground mb-4">Sanskriti University, Mathura • 2021 - 2025</p>
              <p className="text-foreground/80">CGPA: 8.4. Specialized in AI/ML, backend engineering, and system architecture.</p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
