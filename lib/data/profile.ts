export const profile = {
  name: 'Gaurav Jha',
  role: 'AI/ML engineer',
  place: 'Delhi, India',
  email: '007gouravjha@gmail.com',
  github: 'https://github.com/GauravGit-007',
  linkedin: 'https://www.linkedin.com/in/gaurav-jha-06516a296',
  leetcode: 'https://leetcode.com/u/leet_gaurav_it_is/',
};

export const jobs = [
  {
    role: 'Data Scientist Intern',
    company: 'Xcrino Business Solutions, Delhi',
    period: 'Aug 2025 – Mar 2026',
    points: [
      'Built Harvest Signal, a trading-signal research system for futures data, with a FastAPI inference layer, PostgreSQL storage and Redis caching.',
      'Moved a Flask monolith to async FastAPI services, which cut average response time by about 40%.',
      'Designed Glimsbyte, a prompt-to-video pipeline on Azure that runs several models in order and recovers when a stage fails.',
      'Shipped 15+ n8n workflows, including an AI receptionist, a sales agent and an email manager. Together they save an estimated 15+ hours of manual work a week.',
    ],
  },
  {
    role: 'Python Full Stack Trainee',
    company: 'QSpiders, Delhi',
    period: 'Feb 2025 – Aug 2025',
    points: [
      'Built Udaan, a flight dashboard with a Flask backend on the AviationStack and TravelPayouts APIs.',
      'Built its frontend in React, TypeScript, Vite and Tailwind CSS, with flight search, themes and several languages.',
    ],
  },
];

export const education = {
  degree: 'B.Tech in Computer Science and Engineering',
  school: 'Sanskriti University, Mathura',
  period: '2021 – 2025',
  award: 'University Silver Medalist',
  awardNote: 'Graduated with the second-highest marks in the entire batch.',
};

export const toolbox = [
  { name: 'LLMs', items: ['LangChain', 'LangGraph', 'LlamaIndex', 'ChromaDB', 'FAISS', 'Pinecone', 'LoRA / QLoRA', 'AI agents'] },
  { name: 'Machine learning', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'HF Transformers', 'OpenCV', 'Pandas', 'NumPy'] },
  { name: 'Backend', items: ['FastAPI', 'Flask', 'Node.js', 'GraphQL', 'Celery', 'WebSockets'] },
  { name: 'Data', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'] },
  { name: 'Shipping', items: ['Docker', 'AWS', 'Azure', 'HF Spaces', 'GitHub Actions', 'MLflow', 'DVC', 'Linux'] },
  { name: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Bash', 'C'] },
  { name: 'Automation and web', items: ['n8n', 'Webhooks', 'React', 'Vite', 'Tailwind CSS'] },
];
