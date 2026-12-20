import type { Locale } from '@/i18n';
import { localizePath } from '@/i18n';

/** Infantry has no list page: /infantry/ opens on the first squad. */
export function infantryPath(locale: Locale): string {
  return localizePath('/infantry/', locale);
}

export function squadPath(id: string, locale: Locale): string {
  return localizePath(`/infantry/squads/${id}/`, locale);
}

export function assaultPath(locale: Locale, drillAnchor?: string): string {
  return localizePath('/assault-drills/', locale) + (drillAnchor ? `#${drillAnchor}` : '');
}
