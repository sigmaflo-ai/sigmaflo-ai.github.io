import { getPermalink } from './utils/permalinks';

export const BOOK_URL =
  'https://calendar.google.com/appointments/schedules/AcZssZ3A41Nz7Tjh7PXhzDknB_5UbP9kVJf-s58JNnHXmTCsBg5ADYVkf6h-YNkrJvRnceaHiRs8SW6r';
export const CONTACT_EMAIL = 'hello@sigmaflo.ai';

export const headerData = {
  links: [
    { text: 'Problem', href: getPermalink('/#problem') },
    { text: 'How it works', href: getPermalink('/#solution') },
    { text: 'Security', href: getPermalink('/security') },
  ],
  actions: [{ text: 'Book a demo', href: BOOK_URL, target: '_blank', variant: 'primary' }],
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
        { text: 'Security', href: getPermalink('/security') },
        { text: 'Privacy', href: getPermalink('/privacy') },
        { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
      ],
    },
  ],
  footNote: '© 2026 Sigmaflo, Inc. All rights reserved.',
};
