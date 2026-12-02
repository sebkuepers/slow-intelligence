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
    /** Set when the text changed after publication. */
    updated: z.coerce.date().optional(),
    /** Slug of the same article in the other language: links the two for readers and search engines. */
    translation: z.string().optional(),
    /** Room image behind the headline: a file name from public/rooms, without .jpg. */
    room: z.enum(['intro-room', 'room-1-ahead', 'room-6-apse', 'room-7-horizon', 'signin-room']).default('intro-room'),
    /** Place in the list, lowest first. Articles without one follow, newest first. */
    order: z.number().default(99),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
