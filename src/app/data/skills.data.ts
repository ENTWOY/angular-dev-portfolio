import { Skill } from '../models/skill.model';

/** Technical skills — mock data */
export const SKILLS: Skill[] = [
  // Frontend
  { name: 'Angular', category: 'frontend', level: 95, icon: 'devicon-angularjs-plain', iconType: 'devicon' },
  { name: 'TypeScript', category: 'frontend', level: 92, icon: 'devicon-typescript-plain', iconType: 'devicon' },
  { name: 'RxJS', category: 'frontend', level: 88, icon: 'devicon-rxjs-plain', iconType: 'devicon' },
  { name: 'Tailwind CSS', category: 'frontend', level: 90, icon: 'devicon-tailwindcss-original', iconType: 'devicon' },
  { name: 'HTML / CSS', category: 'frontend', level: 95, icon: 'devicon-html5-plain', iconType: 'devicon' },
  { name: 'React', category: 'frontend', level: 75, icon: 'devicon-react-original', iconType: 'devicon' },

  // Backend
  { name: 'Node.js', category: 'backend', level: 82, icon: 'devicon-nodejs-plain', iconType: 'devicon' },
  { name: 'NestJS', category: 'backend', level: 78, icon: 'devicon-nestjs-plain', iconType: 'devicon' },
  { name: 'PostgreSQL', category: 'backend', level: 80, icon: 'devicon-postgresql-plain', iconType: 'devicon' },
  { name: 'MongoDB', category: 'backend', level: 75, icon: 'devicon-mongodb-plain', iconType: 'devicon' },
  { name: 'REST APIs', category: 'backend', level: 90, icon: 'api', iconType: 'material' },
  { name: 'GraphQL', category: 'backend', level: 70, icon: 'devicon-graphql-plain', iconType: 'devicon' },

  // DevOps
  { name: 'Docker', category: 'devops', level: 80, icon: 'devicon-docker-plain', iconType: 'devicon' },
  { name: 'Kubernetes', category: 'devops', level: 65, icon: 'devicon-kubernetes-plain', iconType: 'devicon' },
  { name: 'CI/CD', category: 'devops', level: 82, icon: 'loop', iconType: 'material' },
  { name: 'AWS', category: 'devops', level: 72, icon: 'devicon-amazonwebservices-plain-wordmark', iconType: 'devicon' },

  // Tools
  { name: 'Git', category: 'tools', level: 92, icon: 'devicon-git-plain', iconType: 'devicon' },
  { name: 'Figma', category: 'tools', level: 70, icon: 'devicon-figma-plain', iconType: 'devicon' },
  { name: 'Nx', category: 'tools', level: 78, icon: 'grid_view', iconType: 'material' },
  { name: 'Storybook', category: 'tools', level: 72, icon: 'devicon-storybook-plain', iconType: 'devicon' },
];
