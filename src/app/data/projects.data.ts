import { Project } from '../models/project.model';

/** Portfolio projects — mock data */
export const PROJECTS: Project[] = [
  {
    id: 'zen-commerce',
    title: 'Zen Commerce',
    description:
      'A minimalist e-commerce platform built with Angular and NestJS. Features real-time inventory, Stripe integration, and a clean admin dashboard.',
    technologies: ['Angular', 'NestJS', 'PostgreSQL', 'Stripe', 'Docker'],
    imageUrl: 'https://picsum.photos/seed/zencommerce/640/400',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
    category: 'fullstack',
  },
  {
    id: 'kaizen-board',
    title: 'Kaizen Board',
    description:
      'A kanban-style project management tool with drag-and-drop, real-time collaboration via WebSockets, and team analytics.',
    technologies: ['Angular', 'Firebase', 'RxJS', 'Angular Material', 'Chart.js'],
    imageUrl: 'https://picsum.photos/seed/kaizenboard/640/400',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
    category: 'frontend',
  },
  {
    id: 'sakura-cms',
    title: 'Sakura CMS',
    description:
      'A headless CMS with a beautiful content editor, built for speed and developer experience. Supports Markdown and rich-text blocks.',
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'Tailwind CSS', 'Vercel'],
    imageUrl: 'https://picsum.photos/seed/sakuracms/640/400',
    githubUrl: 'https://github.com',
    featured: true,
    category: 'fullstack',
  },
  {
    id: 'wabi-analytics',
    title: 'Wabi Analytics',
    description:
      'A lightweight web analytics dashboard with privacy-first tracking. No cookies, GDPR-compliant, and beautifully visualized data.',
    technologies: ['Angular', 'D3.js', 'Go', 'ClickHouse', 'Kubernetes'],
    imageUrl: 'https://picsum.photos/seed/wabianalytics/640/400',
    githubUrl: 'https://github.com',
    featured: false,
    category: 'fullstack',
  },
  {
    id: 'sumi-design',
    title: 'Sumi Design System',
    description:
      'A component library and design system inspired by Japanese ink art. Built as an Angular library with Storybook documentation.',
    technologies: ['Angular', 'Storybook', 'Tailwind CSS', 'Chromatic', 'npm'],
    imageUrl: 'https://picsum.photos/seed/sumidesign/640/400',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: false,
    category: 'frontend',
  },
  {
    id: 'kumo-deploy',
    title: 'Kumo Deploy',
    description:
      'A CI/CD pipeline orchestrator with an intuitive web interface. Supports multi-cloud deployments and rollback automation.',
    technologies: ['React', 'Node.js', 'Terraform', 'AWS', 'GitHub Actions'],
    imageUrl: 'https://picsum.photos/seed/kumodeploy/640/400',
    githubUrl: 'https://github.com',
    featured: false,
    category: 'devops',
  },
];
