import type { UIKey } from '@/i18n';

export const FACTIONS = ['blue', 'red', 'rebels'] as const;
export type Faction = (typeof FACTIONS)[number];

/** Top navigation. Only list sections that have pages. Paths are locale-free. */
export const NAV: Array<{ key: UIKey; href: string }> = [
  { key: 'nav.infantry', href: '/infantry/' },
  { key: 'nav.assault', href: '/assault-drills/' },
];

