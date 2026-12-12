import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './content' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    slug: z.string(),
    hub: z.string().default('ai'),
    category: z.string(),
    subcategory: z.string(),
    tags: z.array(z.string()).default([]),
    type: z.enum(['pillar', 'supporting']),
    tldr: z.string(),
    author: z.string(),
    published: z.union([z.string(), z.date()]),
    updated: z.union([z.string(), z.date()]),
    lastChecked: z.union([z.string(), z.date()]),
    ymyl: z.boolean().default(false),
    sensitive: z.boolean().default(false),
    sources: z.array(z.string()).default([]),
  }),
});

export const collections = { posts };
