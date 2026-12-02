import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '@/i18n/types';

export type Article = CollectionEntry<'blog'> & { slug: string };

/** Published articles of one language: by `order`, then newest first. Entry ids look like `en/my-article`. */
export async function articles(locale: Locale): Promise<Article[]> {
  const all = await getCollection('blog', (entry) => !entry.data.draft && entry.id.startsWith(`${locale}/`));
  return all
    .map((entry) => ({ ...entry, slug: entry.id.slice(locale.length + 1) }))
    .sort((a, b) => a.data.order - b.data.order || b.data.date.valueOf() - a.data.date.valueOf());
}

export function blogPath(locale: Locale, slug?: string): string {
  const base = locale === 'de' ? '/de/blog/' : '/blog/';
  return slug ? `${base}${slug}/` : base;
}

export function formatDate(date: Date, locale: Locale): string {
  return date.toLocaleDateString(locale === 'de' ? 'de-DE' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
}
