import { getCollection, type CollectionEntry } from 'astro:content';

import { SITE } from 'astrowind:config';
import { getPermalink } from '~/utils/permalinks';

export type BlogPost = CollectionEntry<'blog'>;

export const BLOG_TITLE = 'Sigmaflo Blog';
export const BLOG_DESCRIPTION =
  'Practical writing for finance teams on the month-end close, workbooks, financial statements and audit readiness.';

/** Published posts, newest first. Drafts are shown in `npm run dev` only and never built. */
export async function getPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const getPostPath = (post: BlogPost): string => getPermalink(`/blog/${post.id}`);

export const absoluteUrl = (path: string): string => String(new URL(path, SITE.site));

export const formatDate = (date: Date): string =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export const ORGANIZATION_JSON_LD = {
  '@type': 'Organization',
  '@id': absoluteUrl('/#organization'),
  name: SITE.name,
  url: absoluteUrl('/'),
  logo: absoluteUrl('/favicon.svg'),
};
