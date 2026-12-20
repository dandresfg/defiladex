import en from './en';
import es from './es';

export const LOCALES = ['en', 'es'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_LABELS: Record<Locale, string> = { en: 'EN', es: 'ES' };

const dictionaries = { en, es } as const;
export type UIKey = keyof typeof en;

export function isLocale(value: string | undefined): value is Locale {
  return (LOCALES as readonly string[]).includes(value ?? '');
}

/** Astro.currentLocale, narrowed to a supported locale. */
export function getLocale(current: string | undefined): Locale {
  return isLocale(current) ? current : DEFAULT_LOCALE;
}

export function useTranslations(locale: Locale) {
  return (key: UIKey): string => dictionaries[locale][key] ?? dictionaries[DEFAULT_LOCALE][key];
}

/** Strip any locale prefix: '/es/infantry/' -> '/infantry/'. */
export function unlocalizePath(path: string): string {
  for (const l of LOCALES) {
    if (l === DEFAULT_LOCALE) continue;
    if (path === `/${l}` || path === `/${l}/`) return '/';
    if (path.startsWith(`/${l}/`)) return path.slice(l.length + 1);
  }
  return path;
}

/** Build a path for a locale from a locale-free path: ('/infantry/', 'es') -> '/es/infantry/'. */
export function localizePath(path: string, locale: Locale): string {
  const clean = unlocalizePath(path.startsWith('/') ? path : `/${path}`);
  return locale === DEFAULT_LOCALE ? clean : `/${locale}${clean === '/' ? '/' : clean}`;
}
