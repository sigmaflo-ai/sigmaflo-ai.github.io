import { getPermalink } from './utils/permalinks';

export const BOOK_URL = 'https://calendar.app.google/ZypybBNZpe1azEvb8';
export const CONTACT_EMAIL = 'hello@sigmaflo.ai';

export const BLOG_HREF = getPermalink('/blog');

export const headerData = {
  links: [
    { text: 'Problem', href: getPermalink('/#problem') },
    { text: 'How it works', href: getPermalink('/#solution') },
    { text: 'Security', href: getPermalink('/security') },
    { text: 'Blog', href: BLOG_HREF },
  ],
  actions: [{ text: 'Book a demo', href: BOOK_URL, target: '_blank', variant: 'primary' as const }],
};

export const footerData = {
  tagline: 'Your workbooks, automated.',
  links: [
    {
      title: 'Product',
      links: [
        { text: 'Problem', href: getPermalink('/#problem') },
        { text: 'How it works', href: getPermalink('/#solution') },
        { text: 'What it automates', href: getPermalink('/#automates') },
      ],
    },
    {
      title: 'Company',
      links: [
        { text: 'Blog', href: BLOG_HREF },
        { text: 'Security', href: getPermalink('/security') },
        { text: 'Privacy', href: getPermalink('/privacy') },
        { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
      ],
    },
  ],
  footNote: '© 2026 Sigmaflo, Inc. All rights reserved.',
};
