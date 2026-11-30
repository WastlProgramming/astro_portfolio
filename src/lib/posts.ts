import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/utils';

export interface PostItem {
  slug: string;
  title: string;
  date: Date;
  excerpt: string;
  tags: string[];
}

/** Beiträge einer Sprache, neueste zuerst. */
export async function getPosts(lang: Lang): Promise<PostItem[]> {
  const entries = lang === 'de' ? await getCollection('blog-de') : await getCollection('blog-en');
  return entries
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map((entry) => ({
      slug: entry.slug,
      title: entry.data.title,
      date: entry.data.date,
      excerpt: entry.data.excerpt,
      tags: entry.data.tags,
    }));
}
