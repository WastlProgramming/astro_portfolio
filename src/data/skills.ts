import type { Localized, Tone } from './site';

export interface SkillGroup {
  tone: Tone;
  icon: string;
  title: Localized;
  items: string[];
}

export const skills: SkillGroup[] = [
  { tone: 'green', icon: 'braces', title: { de: 'Sprachen', en: 'Languages' }, items: ['C#', 'TypeScript', 'Python', 'JavaScript', 'SQL', 'Java'] },
  { tone: 'green', icon: 'layout', title: { de: 'Frontend', en: 'Frontend' }, items: ['Blazor', 'Avalonia UI', 'Vue', 'React', 'Astro', 'Tailwind CSS', 'HTML/CSS', 'Angular'] },
  { tone: 'green', icon: 'db', title: { de: 'Backend', en: 'Backend' }, items: ['.NET', 'EF Core', 'Dapper', 'Node.js', 'REST APIs', 'PostgreSQL', 'MariaDB', 'SQLite'] },
  { tone: 'green', icon: 'spark', title: { de: 'KI / ML', en: 'AI / ML' }, items: ['OpenAI API', 'n8n', 'Prompt Engineering', 'Hugging Face'] },
  { tone: 'green', icon: 'terminal', title: { de: 'Werkzeuge', en: 'Tools' }, items: ['Git', 'GitHub Actions', 'Docker', 'VS Code', 'Linux'] },
  { tone: 'blue', icon: 'briefcase', title: { de: 'Aus dem Beruf', en: 'From my jobs' }, items: ['DevExpress XAF', 'Prisma', 'Electron', 'CI/CD'] },
];
