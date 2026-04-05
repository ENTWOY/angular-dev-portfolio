/** Model representing a technical skill */
export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'devops' | 'tools';
  level: number; // 0–100 proficiency percentage
  icon?: string; // icon name (Material) or class suffix (Devicon)
  iconType?: 'material' | 'devicon'; // defaults to 'material'
}
