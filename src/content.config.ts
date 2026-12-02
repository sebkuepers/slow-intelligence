import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Articles. One Markdown file per article and language:
 *   src/content/blog/en/<slug>.md  →  /blog/<slug>/
 *   src/content/blog/de/<slug>.md  →  /de/blog/<slug>/
 * An article with `draft: true` is never built. As long as a language has no
 * published article, its blog has no pages and no link in the footer.
 */
const blog = defineCollection({
  loader: glob({ pattern: '{en,de}/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
