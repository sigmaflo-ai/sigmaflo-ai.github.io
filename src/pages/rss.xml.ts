import rss from '@astrojs/rss';

import { BLOG_TITLE, BLOG_DESCRIPTION, absoluteUrl, getPostPath, getPosts } from '~/utils/blog';

export async function GET() {
  const posts = await getPosts();

  return rss({
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    site: absoluteUrl('/'),
    trailingSlash: false,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      author: post.data.author,
      link: getPostPath(post),
    })),
  });
}
