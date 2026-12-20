import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

// src/data/doc.json is the database. Each collection reads one part of it,
// and image paths in it are resolved relative to src/data/.

const FACTIONS = ['blue', 'red', 'rebels'] as const;

type Doc = {
  army_builder: Record<string, Array<Record<string, unknown>>>;
  squads: Array<Record<string, unknown>>;
};

// Army-builder units (individual roles and vehicles), one entry per faction.
const units = defineCollection({
  loader: file('src/data/doc.json', {
    parser: (text) => {
      const doc = JSON.parse(text) as Doc;
      return Object.entries(doc.army_builder).flatMap(([faction, list]) =>
        list.map((u) => ({ ...u, id: `${faction}-${u.id}`, slug: u.id, faction })),
      );
    },
  }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      slug: z.string(),
      faction: z.enum(FACTIONS),
      type: z.enum(['infantry', 'vehicle']),
      card: image(),
      art: image(),
      card_inactive: image().optional(),
      art_inactive: image().optional(),
    }),
});

// In-match deploy menu: squads, vehicles and strikes with costs.
const squads = defineCollection({
  loader: file('src/data/doc.json', {
    parser: (text) => (JSON.parse(text) as Doc).squads,
  }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      category: z.enum(['infantry', 'vehicle', 'support']),
      supply_cost: z.number().int().nonnegative(),
      men: z.number().int().positive().nullable(),
      factions: z.array(z.enum(FACTIONS)),
      card: image(),
      // Which roles make up the squad, e.g. [{ role: 'rifleman', count: 4 }].
      // `requires` names a building that changes the line-up (e.g. 'medic-tent').
      composition: z
        .array(
          z.object({
            role: z.string(),
            count: z.number().int().positive(),
            requires: z.string().optional(),
          }),
        )
        .optional(),
    }),
});

export const collections = { units, squads };
