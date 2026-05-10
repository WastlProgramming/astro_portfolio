import { ui, defaultLang } from './ui';

export type Lang = keyof typeof ui;
type TranslationKey = keyof (typeof ui)[typeof defaultLang];

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: TranslationKey): string {
    return (ui[lang][key] as string) || (ui[defaultLang][key] as string);
  };
}

export function getAlternateUrl(url: URL, targetLang: Lang): string {
  const parts = url.pathname.split('/');
  parts[1] = targetLang;
  return parts.join('/') || '/';
}
