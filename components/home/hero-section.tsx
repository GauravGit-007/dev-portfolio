'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/container';
import { ArrowRight } from 'lucide-react';

import { motion } from 'framer-motion';

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  } as any;

  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <Container>
        <motion.div
          className="max-w-4xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            className="text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-tight"
            variants={itemVariants}
          >
            Building Scalable Backend & AI/ML Systems.
          </motion.h1>

          <motion.p
            className="text-xl text-muted-foreground mb-8 leading-relaxed"
            variants={itemVariants}
          >
            Senior Backend-focused Full Stack Engineer specializing in Python (FastAPI, Flask), AI/ML deployment, automation workflows, and cloud-native architecture.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            variants={itemVariants}
          >
            <Link href="/projects">
              <Button size="lg" className="w-full sm:w-auto group">
                View My Projects
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Download Resume
              </Button>
            </a>
            <Link href="/contact">
              <Button size="lg" variant="ghost" className="w-full sm:w-auto">
                Get in Touch
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
