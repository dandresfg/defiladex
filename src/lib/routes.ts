import type { Locale } from '@/i18n';
import { localizePath } from '@/i18n';
import type { Faction } from './site';

/** Blue is the default faction, so it lives at the bare section path. */
export function infantryPath(faction: Faction, locale: Locale): string {
  return localizePath(faction === 'blue' ? '/infantry/' : `/infantry/${faction}/`, locale);
}

export function infantryStaticPaths() {
  return [
    { params: { faction: undefined }, props: { faction: 'blue' as const } },
    { params: { faction: 'red' }, props: { faction: 'red' as const } },
    { params: { faction: 'rebels' }, props: { faction: 'rebels' as const } },
  ];
}

export function squadPath(id: string, locale: Locale): string {
  return localizePath(`/infantry/squads/${id}/`, locale);
}

export function assaultPath(locale: Locale, drillAnchor?: string): string {
  return localizePath('/assault-drills/', locale) + (drillAnchor ? `#${drillAnchor}` : '');
}
