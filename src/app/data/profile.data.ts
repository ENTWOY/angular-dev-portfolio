import { Profile } from '../models/profile.model';

/** Developer profile — mock data */
export const PROFILE: Profile = {
  name: 'Kenji Tanaka',
  role: 'Full Stack Developer',
  tagline: 'Crafting elegant digital experiences with precision and purpose.',
  bio: `I'm a full-stack developer with over 6 years of experience building
scalable web applications. My work blends clean architecture with
thoughtful design — influenced by the Japanese philosophy of kanso
(simplicity) and shibui (understated elegance). I specialize in Angular,
TypeScript, and cloud-native development, and I believe the best code
is code that feels invisible.`,
  email: 'hello@kenjitanaka.dev',
  location: 'Tokyo, Japan',
  avatarUrl: 'https://picsum.photos/seed/avatar/400/400',
  socialLinks: [
    { name: 'GitHub', url: 'https://github.com', icon: 'code' },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'work' },
    { name: 'Twitter', url: 'https://twitter.com', icon: 'chat' },
    { name: 'Email', url: 'mailto:hello@kenjitanaka.dev', icon: 'mail' },
  ],
};
