export type SkillCategory = 'All' | 'Core & Web' | 'Tools & Creative';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
}

export const skillCategories: SkillCategory[] = ['All', 'Core & Web', 'Tools & Creative'];

export const skillsData: SkillItem[] = [
  { name: 'Python', category: 'Core & Web' },
  { name: 'Java', category: 'Core & Web' },
  { name: 'HTML5 & CSS3', category: 'Core & Web' },
  { name: 'Git & GitHub', category: 'Tools & Creative' },
  { name: 'Vercel', category: 'Tools & Creative' },
  { name: 'DaVinci Resolve', category: 'Tools & Creative' },
  { name: 'Canva', category: 'Tools & Creative' },
];
