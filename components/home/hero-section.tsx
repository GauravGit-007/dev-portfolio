import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/container';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="pt-24 pb-20">
      <Container>
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
            Building Scalable Backend & AI/ML Systems.
          </h1>

          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Senior Backend-focused Full Stack Engineer specializing in Python (FastAPI, Flask), AI/ML deployment, automation workflows, and cloud-native architecture.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/projects">
              <Button size="lg" className="w-full sm:w-auto">
                View Projects
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Download Resume
              </Button>
            </a>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
