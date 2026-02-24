'use client';

import Link from 'next/link';
import { Container } from '@/components/container';
import { SectionTitle } from '@/components/section-title';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { featuredProjects } from '@/lib/data/projects';
import { Github, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export function ProjectsSection() {
  return (
    <section className="py-20">
      <Container>
        <SectionTitle subtitle="Production systems that demonstrate architectural thinking">
          Featured Projects
        </SectionTitle>

        <div className="space-y-8">
          {featuredProjects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="border border-border rounded-lg p-8 hover:border-foreground/30 hover:bg-muted/30 transition-all group relative"
            >
              <Link href={`/projects/${project.slug}`} className="absolute inset-0 z-0">
                <span className="sr-only">View {project.name} Details</span>
              </Link>

              <div className="flex flex-col md:flex-row md:items-start md:justify-between md:gap-8 mb-4 relative z-10 pointer-events-none">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-foreground/90">
                    {project.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">{project.tagline}</p>
                  <p className="text-foreground/80 leading-relaxed">{project.description}</p>
                </div>
              </div>

              <div className="space-y-4 relative z-10">
                <div className="pointer-events-none">
                  <p className="text-sm font-medium text-muted-foreground mb-2">Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.slice(0, 6).map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="pointer-events-none">
                  <p className="text-sm font-medium text-muted-foreground mb-2">Architecture</p>
                  <p className="text-sm text-foreground/80">{project.architecture}</p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 relative z-20">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm hover:text-foreground/70 transition-colors bg-background/50 px-3 py-1 rounded-md border border-border hover:border-foreground/20"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                  <Button variant="outline" size="sm" asChild className="relative z-20">
                    <Link href={`/projects/${project.slug}`} className="flex items-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      View Details
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/projects">
            <Button variant="outline" size="lg">
              View All Projects
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
