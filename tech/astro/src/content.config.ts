import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const posts = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: '../content' }),
  schema: z.object({ title: z.string(), description: z.string(), slug: z.string(), category: z.string(),
    subcategory: z.string().optional(), tldr: z.string().optional(), published: z.coerce.date(),
    updated: z.coerce.date().optional(), sources: z.array(z.string()).default([]) }).passthrough(),
});
export const collections = { posts };
