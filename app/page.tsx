import { HeroSection } from '@/components/home/hero-section';
import { StatsSection } from '@/components/home/stats-section';
import { ProjectsSection } from '@/components/home/projects-section';
import { TechStackSection } from '@/components/home/tech-stack-section';
import { PhilosophySection } from '@/components/home/philosophy-section';
import { SectionWrapper } from '@/components/section-wrapper';

export default function Home() {
  return (
    <>
      <HeroSection />
      <SectionWrapper>
        <StatsSection />
      </SectionWrapper>
      <SectionWrapper delay={0.1}>
        <ProjectsSection />
      </SectionWrapper>
      <SectionWrapper delay={0.1}>
        <TechStackSection />
      </SectionWrapper>
      <SectionWrapper delay={0.1}>
        <PhilosophySection />
      </SectionWrapper>
    </>
  );
}
