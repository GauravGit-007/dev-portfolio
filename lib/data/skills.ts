import { Skill } from '../types';

export const skills: Skill[] = [
  { name: 'Python', category: 'backend' },
  { name: 'JavaScript', category: 'backend' },
  { name: 'C', category: 'backend' },
  { name: 'SQL', category: 'backend' },
  { name: 'Bash', category: 'backend' },
  { name: 'FastAPI', category: 'backend' },
  { name: 'Flask', category: 'backend' },
  { name: 'Node.js', category: 'backend' },
  { name: 'Express', category: 'backend' },
  { name: 'REST', category: 'backend' },
  { name: 'GraphQL', category: 'backend' },
  { name: 'TensorFlow', category: 'ai-ml' },
  { name: 'PyTorch', category: 'ai-ml' },
  { name: 'scikit-learn', category: 'ai-ml' },
  { name: 'HuggingFace', category: 'ai-ml' },
  { name: 'OpenCV', category: 'ai-ml' },
  { name: 'n8n', category: 'automation' },
  { name: 'Redis', category: 'automation' },
  { name: 'Webhooks', category: 'automation' },
  { name: 'Cron Jobs', category: 'automation' },
  { name: 'MongoDB', category: 'database' },
  { name: 'PostgreSQL', category: 'database' },
  { name: 'MySQL', category: 'database' },
  { name: 'Oracle', category: 'database' },
  { name: 'Docker', category: 'cloud' },
  { name: 'AWS', category: 'cloud' },
  { name: 'Azure', category: 'cloud' },
  { name: 'GitHub Actions', category: 'cloud' },
  { name: 'Linux', category: 'cloud' },
  { name: 'Git', category: 'cloud' },
  { name: 'HTML', category: 'frontend' },
  { name: 'CSS', category: 'frontend' },
  { name: 'React', category: 'frontend' }
];

export const skillsByCategory = {
  backend: skills.filter(s => s.category === 'backend'),
  'ai-ml': skills.filter(s => s.category === 'ai-ml'),
  automation: skills.filter(s => s.category === 'automation'),
  cloud: skills.filter(s => s.category === 'cloud'),
  database: skills.filter(s => s.category === 'database'),
  frontend: skills.filter(s => s.category === 'frontend')
};
