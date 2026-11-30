import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  excerpt: z.string(),
});

/** Je Sprache ein Ordner unter src/content. Die id eines Beitrags ist der Dateiname ohne Endung. */
const blog = (folder: string) =>
  defineCollection({
    loader: glob({ pattern: '**/*.md', base: `./src/content/${folder}` }),
    schema,
  });

export const collections = {
  'blog-en': blog('blog-en'),
  'blog-de': blog('blog-de'),
};
