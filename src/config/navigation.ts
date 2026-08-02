/**
 * Navigation configuration.
 * Defines header and footer navigation links.
 */

export interface NavItem {
  title: string;
  href: string;
  description?: string;
  external?: boolean;
}

export const mainNav: NavItem[] = [
  {
    title: 'Home',
    href: '/',
  },
  {
    title: 'Browse Flashcards',
    href: '/browse',
    description: 'Browse all data engineering and AI flashcards',
  },
  {
    title: 'SQL Course',
    href: '/sql',
    description: 'Structured 10-module SQL Learning Path for Data Engineers',
  },
  {
    title: 'Categories',
    href: '/categories',
    description: 'Explore flashcards organized by technical domain',
  },
  {
    title: 'About',
    href: '/about',
    description: 'Learn about the ArchLab mission and learning philosophy',
  },
  {
    title: 'Contribute',
    href: '/contribute',
    description: 'Contribute new flashcards and join the open source community',
  },
];

export const footerNav: NavItem[] = [
  {
    title: 'About',
    href: '/about',
  },
  {
    title: 'Contribute',
    href: '/contribute',
  },
  {
    title: 'Privacy',
    href: '/privacy',
  },
  {
    title: 'GitHub',
    href: 'https://github.com/archlab/flashcards',
    external: true,
  },
];
