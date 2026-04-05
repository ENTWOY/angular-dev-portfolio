import { Profile } from '../models/profile.model';

/** Developer profile — mock data */
export const PROFILE: Profile = {
  name: 'Kenji Tanaka',
  role: 'Full Stack Developer',
  tagline: 'Crafting elegant digital experiences with precision and purpose.',
  bio: `Full-stack developer passionate about building scalable, elegant web applications.`,
  yearsOfExperience: 6,
  bioHighlights: [
    {
      label: '+6 years of experience',
      description: 'building scalable web applications for startups and enterprise clients across diverse industries.',
    },
    {
      label: 'Specialized in Angular & TypeScript',
      description: 'with deep expertise in reactive architectures, RxJS, and modern component-driven development.',
    },
    {
      label: 'Cloud-native development',
      description: 'designing and deploying microservices on AWS and GCP using Docker, Kubernetes, and CI/CD pipelines.',
    },
    {
      label: 'Inspired by Kanso (簡素)',
      description: 'the Japanese philosophy of simplicity — I write clean, maintainable code and craft interfaces with understated elegance.',
    },
    {
      label: 'Architecture-first mindset',
      description: 'advocating for clean architecture, SOLID principles, and test-driven development as foundations for lasting software.',
    },
  ],
  email: 'hello@kenjitanaka.dev',
  location: 'Tokyo, Japan',
  avatarUrl: 'https://picsum.photos/seed/avatar/400/400',
  socialLinks: [
    { name: 'GitHub', url: 'https://github.com', icon: 'devicon-github-original', iconType: 'devicon' },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'devicon-linkedin-plain', iconType: 'devicon' },
    { name: 'Twitter', url: 'https://twitter.com', icon: 'devicon-twitter-original', iconType: 'devicon' },
    { name: 'Email', url: 'mailto:hello@kenjitanaka.dev', icon: 'mail', iconType: 'material' },
  ],
};
