/** Model representing a social media / external link */
export interface SocialLink {
  name: string;
  url: string;
  icon: string; // Material icon name
}

/** Model representing the developer's personal profile */
export interface Profile {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  email: string;
  location: string;
  avatarUrl: string;
  socialLinks: SocialLink[];
}
