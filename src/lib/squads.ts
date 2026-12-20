import { getCollection } from 'astro:content';
import doc from '@/data/doc.json';

/** Squad ids in doc.json order, which follows the in-game deploy menu left to right. */
const MENU_ORDER = new Map((doc.squads as Array<{ id?: string; name: string }>).map((s, i) => [s.name, i]));

/** Infantry squads in the order the in-game deploy menu shows them (Medevac first). */
export async function getInfantrySquads() {
  const squads = await getCollection('squads', (s) => s.data.category === 'infantry');
  return squads.sort((a, b) => (MENU_ORDER.get(a.data.name) ?? 0) - (MENU_ORDER.get(b.data.name) ?? 0));
}
