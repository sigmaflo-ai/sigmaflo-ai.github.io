import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per post in src/content/blog/. The file name is the URL slug.
// A post with a missing or malformed field fails the build instead of going live broken.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(110),
    description: z.string().max(200),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Sigmaflo'),
    authorTitle: z.string().optional(),
    authorUrl: z.url().optional(),
    /** Social card image: a path under /public (e.g. /blog/close-timeline.png) or a full URL, 1200x630. */
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    keywords: z.array(z.string()).default([]),
    /** Question and answer pairs. Shown as a collapsed list at the end of the post and emitted as FAQPage structured data. */
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
