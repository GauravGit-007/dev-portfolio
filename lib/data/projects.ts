import { Project, CaseStudy } from '../types';

export const projects: Project[] = [
  {
    id: '1',
    slug: 'nolan-video-automation',
    name: 'NOLAN',
    tagline: 'Prompt-to-Video Automation System',
    description: 'Multi-stage AI pipeline orchestrating video generation on Azure with n8n workflow automation.',
    longDescription: 'NOLAN is a production-grade automation system that transforms text prompts into complete video outputs through a sophisticated multi-model pipeline. Built on Azure infrastructure with n8n orchestration, it handles prompt processing, multiple AI model coordination, video generation, and delivery.',
    impact: [
      'Automated entire video production workflow',
      'Reduced video generation time by 85%',
      'Successfully orchestrated 4 different AI models',
      'Processed 500+ video requests in production'
    ],
    techStack: ['Python', 'FastAPI', 'n8n', 'Azure', 'Redis', 'Webhooks', 'Docker'],
    architecture: 'Microservices architecture with n8n orchestration layer. FastAPI backend handles model inference, Redis manages job queues, Azure blob storage for asset management. Webhook-driven async processing pipeline.',
    challenges: [
      'Coordinating multiple AI models with different latencies',
      'Managing GPU resources efficiently across concurrent requests',
      'Implementing robust retry logic for failed generations',
      'Optimizing video encoding pipeline for quality and speed'
    ],
    results: [
      '85% reduction in manual video creation time',
      '99.2% uptime across production deployments',
      'Sub-30s response time for standard prompts',
      'Successfully scaled to handle concurrent requests'
    ],
    githubUrl: 'https://github.com/GauravGit-007/NOLAN-Prompt-To-Video-Module',
    featured: true,
    category: 'ai-ml'
  },
  {
    id: '2',
    slug: 'harvest-signal-trading',
    name: 'Harvest Signal',
    tagline: 'ML-Powered NASDAQ Trading System',
    description: 'Time-series prediction model achieving 74% accuracy on NASDAQ data with FastAPI inference backend.',
    longDescription: 'A machine learning trading system that analyzes historical market data to predict short-term price movements. Built with scikit-learn and deployed via FastAPI, the system processes real-time market feeds and generates trading signals.',
    impact: [
      '74% prediction accuracy on test data',
      'Real-time inference under 100ms',
      'Processed 10M+ data points for training',
      'Production-ready API with comprehensive monitoring'
    ],
    techStack: ['Python', 'FastAPI', 'scikit-learn', 'pandas', 'PostgreSQL', 'Redis', 'Docker'],
    architecture: 'Three-tier architecture: Data ingestion layer (market feeds), ML inference engine (FastAPI), and results storage (PostgreSQL). Redis caching for frequently accessed predictions. Dockerized deployment on AWS EC2.',
    challenges: [
      'Handling high-frequency market data ingestion',
      'Feature engineering from raw OHLCV data',
      'Preventing overfitting in time-series models',
      'Implementing real-time inference with acceptable latency'
    ],
    results: [
      '74% directional accuracy on NASDAQ test set',
      'Sub-100ms inference latency p99',
      'Backtested across 3 years of historical data',
      'Automated retraining pipeline for model updates'
    ],
    githubUrl: 'https://github.com/GauravGit-007/trade_managment_git',
    featured: true,
    category: 'ai-ml'
  },
  {
    id: '3',
    slug: 'yolov5-object-detection',
    name: 'YOLOv5 Real-Time Detection',
    tagline: 'Production Object Detection Pipeline',
    description: 'OpenCV-based real-time object detection system with structured JSON outputs and REST API.',
    longDescription: 'A production-ready object detection service built on YOLOv5, providing real-time inference through a FastAPI endpoint. Supports batch processing, confidence thresholding, and structured output formats.',
    impact: [
      'Real-time detection at 30+ FPS',
      '80+ object classes supported',
      'RESTful API for easy integration',
      'Deployed for security monitoring use case'
    ],
    techStack: ['Python', 'YOLOv5', 'OpenCV', 'FastAPI', 'PyTorch', 'Docker', 'NVIDIA CUDA'],
    architecture: 'Containerized inference service with GPU acceleration. FastAPI handles HTTP requests, OpenCV preprocesses frames, YOLOv5 performs detection, post-processing formats results as structured JSON.',
    challenges: [
      'Optimizing inference speed without sacrificing accuracy',
      'Managing GPU memory for concurrent requests',
      'Implementing efficient frame preprocessing',
      'Handling video streams and batch image processing'
    ],
    results: [
      'Achieved 30+ FPS on 1080p video streams',
      'mAP@0.5 of 0.85 on custom dataset',
      'Deployed in production for security monitoring',
      'REST API serving 1000+ requests per day'
    ],
    githubUrl: 'https://github.com/GauravGit-007/ObjectDetection-and-Comparison',
    featured: true,
    category: 'ai-ml'
  },
  {
    id: '4',
    slug: 'omnitrix-os',
    name: 'Omnitrix OS',
    tagline: 'Custom Operating System Built from Scratch',
    description: 'Bare-metal OS written in C and x86 Assembly with custom bootloader and kernel.',
    longDescription: 'A minimal operating system built from the ground up to understand low-level system programming. Features custom bootloader, kernel with basic process management, memory management, and VGA text mode output.',
    impact: [
      'Boots directly on x86 hardware',
      'Custom memory manager implementation',
      'Basic process scheduling',
      'VGA driver for console output'
    ],
    techStack: ['C', 'x86 Assembly', 'GNU Make', 'QEMU', 'GDB'],
    architecture: 'Two-stage bootloader: Stage 1 (512 bytes) loads Stage 2, which loads the kernel. Kernel implements protected mode, GDT, IDT, basic paging, and a simple round-robin scheduler.',
    challenges: [
      'Understanding x86 protected mode and paging',
      'Debugging without standard debugging tools',
      'Implementing interrupt handling correctly',
      'Managing memory without standard library functions'
    ],
    results: [
      'Successfully boots on real hardware and QEMU',
      'Handles keyboard interrupts correctly',
      'Implements basic memory protection',
      'Achieved stable context switching between processes'
    ],
    githubUrl: 'https://github.com/GauravGit-007/Omnitrix-os',
    featured: true,
    category: 'systems'
  },
  {
    id: '5',
    slug: 'automation-workflows',
    name: 'Enterprise Automation Suite',
    tagline: '15+ Production Automation Workflows',
    description: 'n8n-based automation infrastructure handling data pipelines, notifications, and integrations.',
    longDescription: 'A comprehensive automation platform built with n8n, managing various enterprise workflows including data synchronization, notification systems, reporting automation, and third-party integrations.',
    impact: [
      '15+ workflows in production',
      '500+ daily automated tasks',
      '90% reduction in manual operations',
      'Zero-downtime deployments'
    ],
    techStack: ['n8n', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'Webhooks', 'Cron'],
    architecture: 'Self-hosted n8n instance with PostgreSQL for workflow storage. Redis for caching and rate limiting. Docker Compose orchestration. Webhook endpoints for external triggers.',
    challenges: [
      'Designing fault-tolerant workflows',
      'Managing secrets and credentials securely',
      'Implementing proper error handling and retry logic',
      'Monitoring workflow health and performance'
    ],
    results: [
      '99.5% workflow success rate',
      'Average execution time under 5 seconds',
      'Automated 500+ daily repetitive tasks',
      'Saved 20+ hours per week in manual work'
    ],
    githubUrl: 'https://github.com/GauravGit-007/n8n-workshop',
    featured: true,
    category: 'automation'
  },
  {
    id: '6',
    slug: 'ai-chatbot-microservices',
    name: 'AI Chatbot Microservices',
    tagline: 'Modular NLP Chatbot Platform',
    description: 'Microservices-based chatbot architecture with independent NLP and routing services.',
    longDescription: 'A scalable chatbot platform designed using microservices. It features independent modules for natural language processing, intent handling, and message routing, allowing for easy expansion and integration with various communication channels.',
    impact: [
      'Architected modular NLP pipeline',
      'Implemented async routing services',
      'Scaled to handle multiple concurrent users',
      'Designed for easy third-party integration'
    ],
    techStack: ['Python', 'FastAPI', 'Redis', 'Docker', 'NLP', 'Microservices'],
    architecture: 'Modular microservices connected via REST APIs and message queues. Each service (intent, NLP, router) scales independently.',
    challenges: [
      'Managing state across distributed services',
      'Ensuring low-latency intent recognition',
      'Handling asynchronous message delivery',
      'Securing inter-service communication'
    ],
    results: [
      'Achieved sub-200ms response time per turn',
      'Successfully integrated with Slack and Telegram',
      'Modular design reduced development time for new features by 40%',
      'Deployed on AWS using Docker containers'
    ],
    githubUrl: 'https://github.com/GauravGit-007',
    featured: false,
    category: 'ai-ml'
  }
];

export const caseStudies: CaseStudy[] = [
  {
    ...projects[0],
    problemStatement: 'Content creators needed a way to rapidly generate videos from text prompts, but existing solutions were either too expensive, too slow, or required significant technical knowledge to operate. Manual video creation workflows involved coordinating multiple AI tools, managing asset storage, and handling complex encoding pipelines.',
    solution: 'Built NOLAN, an end-to-end automated video generation system that accepts text prompts via API and returns complete videos. The system orchestrates multiple AI models through n8n workflows, manages GPU resources efficiently, and handles all asset processing automatically.',
    technicalDetails: [
      'Implemented FastAPI microservices for each AI model (text-to-image, image-to-video, audio generation)',
      'Designed n8n workflow orchestration with conditional branching and error recovery',
      'Built Redis-based job queue system for managing concurrent requests',
      'Implemented Azure Blob Storage integration for asset management',
      'Created webhook-driven async processing pipeline for long-running tasks',
      'Deployed GPU-accelerated Docker containers on Azure VMs',
      'Implemented comprehensive logging and monitoring with Prometheus'
    ],
    metrics: [
      { label: 'Processing Time Reduction', value: '85%' },
      { label: 'System Uptime', value: '99.2%' },
      { label: 'Videos Generated', value: '500+' },
      { label: 'Average Response Time', value: '<30s' }
    ]
  },
  {
    ...projects[1],
    problemStatement: 'Traditional trading strategies rely on technical indicators and manual analysis, which is time-consuming and prone to emotional bias. There was a need for a data-driven approach that could analyze market patterns and generate actionable signals in real-time.',
    solution: 'Developed Harvest Signal, a machine learning system that processes historical NASDAQ data to predict short-term price movements. The system uses engineered features from OHLCV data, trains on years of market history, and provides real-time predictions through a production API.',
    technicalDetails: [
      'Engineered 50+ features from raw OHLCV data including moving averages, momentum indicators, and volatility measures',
      'Implemented time-series cross-validation to prevent lookahead bias',
      'Built FastAPI inference service with sub-100ms latency requirements',
      'Designed PostgreSQL schema for efficient time-series data storage',
      'Implemented Redis caching layer for frequently accessed predictions',
      'Created automated retraining pipeline triggered by model drift detection',
      'Deployed on AWS EC2 with auto-scaling based on request volume'
    ],
    metrics: [
      { label: 'Prediction Accuracy', value: '74%' },
      { label: 'Inference Latency (p99)', value: '<100ms' },
      { label: 'Training Data Points', value: '10M+' },
      { label: 'Backtesting Period', value: '3 years' }
    ]
  }
];

export const featuredProjects = projects.filter(p => p.featured);
