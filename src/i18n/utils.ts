import { ui, defaultLang } from './ui';

export type Lang = keyof typeof ui;
export type TranslationKey = keyof (typeof ui)[typeof defaultLang];

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: TranslationKey): string {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

/**
 * Gleiche Seite in der anderen Sprache. Blog-Artikel haben je Sprache eigene
 * Slugs, deshalb führt der Wechsel dort zur Blog-Übersicht.
 */
export function getAlternateUrl(url: URL, targetLang: Lang): string {
  const parts = url.pathname.split('/').filter(Boolean);
  if (parts.length === 0 || !(parts[0] in ui)) return `/${targetLang}/`;
  parts[0] = targetLang;
  if (isBlogPost(url)) parts.length = 2;
  return `/${parts.join('/')}/`;
}

/** Blog-Artikel haben kein direktes Gegenstück in der anderen Sprache. */
export function isBlogPost(url: URL): boolean {
  const parts = url.pathname.split('/').filter(Boolean);
  return parts[1] === 'blog' && parts.length > 2;
}

const months: Record<Lang, string[]> = {
  de: ['Jan', 'Feb', 'März', 'Apr', 'Mai', 'Juni', 'Juli', 'Aug', 'Sept', 'Okt', 'Nov', 'Dez'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

/** '2024-09' -> 'Sept 2024' */
export function formatMonthName(ym: string, lang: Lang): string {
  const [year, month] = ym.split('-');
  return `${months[lang][Number(month) - 1]} ${year}`;
}

/** '2024-09' -> '09/2024' */
export function formatMonthNumeric(ym: string): string {
  const [year, month] = ym.split('-');
  return `${month}/${year}`;
}

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
