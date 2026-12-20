import { getCollection } from 'astro:content';

/** Infantry squads in the order the left list shows them (by name). */
export async function getInfantrySquads() {
  return (await getCollection('squads', (s) => s.data.category === 'infantry')).sort((a, b) =>
    a.data.name.localeCompare(b.data.name),
  );
}
