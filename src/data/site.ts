import type { Lang } from '../i18n/utils';

export type Localized<T = string> = Record<Lang, T>;
export type Tone = 'blue' | 'amber' | 'green' | 'neutral';

export const site = {
  name: 'Bastian Bichler',
  firstName: 'Bastian',
  lastName: 'Bichler',
  initials: 'BB',
  /** Fallback, wenn PUBLIC_CONTACT_EMAIL nicht gesetzt ist. */
  fallbackEmail: 'bichlerbastian@gmail.com',
  links: [
    { key: 'LinkedIn', icon: 'linkedin', value: 'bastian-bichler', href: 'https://www.linkedin.com/in/bastian-bichler/' },
    { key: 'GitHub', icon: 'github', value: 'WastlProgramming', href: 'https://github.com/WastlProgramming' },
    { key: 'Instagram', icon: 'instagram', value: 'einfachbasde', href: 'https://www.instagram.com/einfachbasde/' },
  ],
} as const;

export function contactEmail(): string {
  return import.meta.env.PUBLIC_CONTACT_EMAIL || site.fallbackEmail;
}

/** Sektionen der Startseite: Reihenfolge = Navigation und Nummerierung. */
export const sections = {
  experience: { id: { de: 'erfahrung', en: 'experience' }, nav: { de: 'Erfahrung', en: 'Experience' } },
  projects: { id: { de: 'projekte', en: 'projects' }, nav: { de: 'Projekte', en: 'Projects' } },
  skills: { id: { de: 'skills', en: 'skills' }, nav: { de: 'Skills', en: 'Skills' } },
  career: { id: { de: 'werdegang', en: 'career' }, nav: { de: 'Werdegang', en: 'Career' } },
  mindset: { id: { de: 'mindset', en: 'mindset' }, nav: { de: 'Mindset', en: 'Mindset' } },
  blog: { id: { de: 'blog', en: 'blog' }, nav: { de: 'Blog', en: 'Blog' } },
  contact: { id: { de: 'kontakt', en: 'contact' }, nav: { de: 'Kontakt', en: 'Contact' } },
} as const satisfies Record<string, { id: Localized; nav: Localized }>;

export type SectionKey = keyof typeof sections;
export const sectionKeys = Object.keys(sections) as SectionKey[];

/** "01 / Erfahrung" */
export function sectionLabel(key: SectionKey, lang: Lang): string {
  const no = String(sectionKeys.indexOf(key) + 1).padStart(2, '0');
  return `${no} / ${sections[key].nav[lang]}`;
}
