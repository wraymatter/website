import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const packs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/packs' }),
  schema: z.object({
    title: z.string(),
    tag: z.string(),
    price: z.string(),
    order: z.number(),
    summary: z.string(),
    includes: z.array(z.string()),
    checkout: z.string(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { packs };
