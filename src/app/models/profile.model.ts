export interface SocialLink {
  name: string;
  url: string;
  icon: string; // icon name or class
  iconType?: 'material' | 'devicon';
}

/** A key highlight for the About bio section */
export interface BioHighlight {
  label: string;       // bold introductory phrase
  description: string; // supporting detail
}

/** Model representing the developer's personal profile */
export interface Profile {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  yearsOfExperience: number;
  bioHighlights: BioHighlight[];
  email: string;
  location: string;
  avatarUrl: string;
  socialLinks: SocialLink[];
}
