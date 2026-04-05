import { Skill } from '../models/skill.model';

/** Technical skills — mock data */
export const SKILLS: Skill[] = [
  // Frontend
  { name: 'Angular', category: 'frontend', level: 95, icon: 'web' },
  { name: 'TypeScript', category: 'frontend', level: 92, icon: 'code' },
  { name: 'RxJS', category: 'frontend', level: 88, icon: 'sync' },
  { name: 'Tailwind CSS', category: 'frontend', level: 90, icon: 'palette' },
  { name: 'HTML / CSS', category: 'frontend', level: 95, icon: 'language' },
  { name: 'React', category: 'frontend', level: 75, icon: 'web' },

  // Backend
  { name: 'Node.js', category: 'backend', level: 82, icon: 'dns' },
  { name: 'NestJS', category: 'backend', level: 78, icon: 'hub' },
  { name: 'PostgreSQL', category: 'backend', level: 80, icon: 'storage' },
  { name: 'MongoDB', category: 'backend', level: 75, icon: 'storage' },
  { name: 'REST APIs', category: 'backend', level: 90, icon: 'api' },
  { name: 'GraphQL', category: 'backend', level: 70, icon: 'share' },

  // DevOps
  { name: 'Docker', category: 'devops', level: 80, icon: 'inventory_2' },
  { name: 'Kubernetes', category: 'devops', level: 65, icon: 'cloud' },
  { name: 'CI/CD', category: 'devops', level: 82, icon: 'loop' },
  { name: 'AWS', category: 'devops', level: 72, icon: 'cloud_queue' },

  // Tools
  { name: 'Git', category: 'tools', level: 92, icon: 'merge_type' },
  { name: 'Figma', category: 'tools', level: 70, icon: 'brush' },
  { name: 'Nx', category: 'tools', level: 78, icon: 'grid_view' },
  { name: 'Storybook', category: 'tools', level: 72, icon: 'auto_stories' },
];
