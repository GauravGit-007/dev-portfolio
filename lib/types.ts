export interface Project {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  impact: string[];
  techStack: string[];
  architecture: string;
  challenges: string[];
  results: string[];
  githubUrl: string;
  featured: boolean;
  category: 'ai-ml' | 'systems' | 'automation' | 'backend';
}

export interface CaseStudy extends Project {
  problemStatement: string;
  solution: string;
  technicalDetails: string[];
  metrics: Array<{ label: string; value: string }>;
}

export interface Skill {
  name: string;
  category: 'backend' | 'ai-ml' | 'automation' | 'cloud' | 'database' | 'frontend';
}

export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  published: boolean;
  publishedAt: string;
  readingTime: number;
  tags: string[];
}
