import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({
    base: './vault',
    // Never load private drafts or their attachments in production.
    pattern: import.meta.env.DEV
      ? ['posts/*/index.md', 'drafts/*/index.md']
      : 'posts/*/index.md',
    generateId: ({ entry, data }) => {
      const slug = String(data.slug || entry.split('/')[1]).trim();
      if (!/^[\p{L}\p{N}][\p{L}\p{N}\p{M}_-]*$/u.test(slug)) {
        throw new Error(`请检查 ${entry} 的 slug，使用中文、字母、数字、短横线或下划线。`);
      }
      return slug;
    },
  }),
  schema: z.object({
    title: z.string().trim().min(1),
    date: z.coerce.date(),
    description: z.string().nullish(),
    tags: z.array(z.string()).nullish(),
    draft: z.boolean().default(true),
  }),
});

export const collections = { posts };
