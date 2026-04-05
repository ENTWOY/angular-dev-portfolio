import { Experience } from '../models/experience.model';

/** Work experience — mock data */
export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-1',
    company: 'Tsukiji Technologies',
    role: 'Senior Frontend Engineer',
    period: 'Jan 2023 — Present',
    description:
      'Leading the frontend architecture for enterprise SaaS products. Migrated legacy AngularJS codebase to Angular 17+ with standalone components. Established design system and CI/CD pipelines.',
    technologies: ['Angular', 'TypeScript', 'Nx', 'Tailwind CSS', 'Jenkins'],
  },
  {
    id: 'exp-2',
    company: 'Neon Wave Studios',
    role: 'Full Stack Developer',
    period: 'Mar 2021 — Dec 2022',
    description:
      'Built real-time collaboration features for a digital whiteboard product. Developed RESTful APIs and WebSocket services. Improved page load performance by 40%.',
    technologies: ['Angular', 'Node.js', 'MongoDB', 'Socket.io', 'AWS'],
  },
  {
    id: 'exp-3',
    company: 'Kōyō Digital',
    role: 'Frontend Developer',
    period: 'Jun 2019 — Feb 2021',
    description:
      'Developed responsive web applications for fintech clients. Implemented complex reactive forms, data visualization dashboards, and accessibility improvements.',
    technologies: ['Angular', 'RxJS', 'D3.js', 'SCSS', 'Figma'],
  },
  {
    id: 'exp-4',
    company: 'Freelance',
    role: 'Web Developer',
    period: 'Jan 2018 — May 2019',
    description:
      'Designed and developed websites and web apps for small businesses and startups. Focused on performance optimization and clean, maintainable code.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'WordPress', 'PHP'],
  },
];
