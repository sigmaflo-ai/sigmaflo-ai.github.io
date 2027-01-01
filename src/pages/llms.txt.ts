import { METADATA, SITE } from 'astrowind:config';
import { absoluteUrl, getPostPath, getPosts } from '~/utils/blog';
import { getPermalink } from '~/utils/permalinks';

// A plain-text index of the site for AI assistants (llmstxt.org). Rebuilt on every deploy.
export async function GET() {
  const posts = await getPosts();

  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${METADATA.description}`,
    '',
    '## Pages',
    '',
    `- [Home](${absoluteUrl('/')}): What Sigmaflo does and how it works`,
    `- [Security](${absoluteUrl(getPermalink('/security'))}): Deployment, data handling, access controls and compliance`,
  ];

  if (posts.length) lines.push(`- [Blog](${absoluteUrl(getPermalink('/blog'))}): Writing for finance teams`);

  if (posts.length) {
    lines.push('', '## Blog posts', '');
    for (const post of posts) {
      lines.push(`- [${post.data.title}](${absoluteUrl(getPostPath(post))}): ${post.data.description}`);
    }
  }

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
