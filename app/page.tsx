import { HeroSection } from '@/components/home/hero-section';
import { StatsSection } from '@/components/home/stats-section';
import { ProjectsSection } from '@/components/home/projects-section';
import { TechStackSection } from '@/components/home/tech-stack-section';
import { PhilosophySection } from '@/components/home/philosophy-section';

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ProjectsSection />
      <TechStackSection />
      <PhilosophySection />
    </>
  );
}
