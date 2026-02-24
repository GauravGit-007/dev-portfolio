import { Container } from '@/components/container';

const stats = [
  { label: 'ML Trading Accuracy', value: '74%' },
  { label: 'Automation Workflows', value: 'Multiple' },
  { label: 'Video Generation', value: 'Multi-Model' },
  { label: 'University CGPA', value: '8.4/10' }
];

export function StatsSection() {
  return (
    <section className="py-16 border-y border-border">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-2xl md:text-3xl font-bold mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
