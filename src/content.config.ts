import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.date(),
    description: z.string(),
    author: z.string().default("Chris Cowley"),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    youtube: z.string().optional(),
  }),
});

// One YAML file per game, in a folder named after the year it was completed:
// src/content/games/2026/some-game.yaml (see the README in that folder)
const games = defineCollection({
  loader: glob({ pattern: '[0-9][0-9][0-9][0-9]/*.yaml', base: './src/content/games' }),
  schema: ({ image }) => z.object({
    // Coerced so unquoted numeric titles (e.g. 1942) still work
    title: z.coerce.string(),
    released: z.number().int().min(1950).max(2100),
    rating: z.number().min(0.5).max(5).multipleOf(0.5),
    cover: image(),
    devices: z.array(z.string()).default([]),
    gameOfTheYear: z.boolean().default(false),
    replayed: z.boolean().default(false),
  }),
});

export const collections = { blog, games };
