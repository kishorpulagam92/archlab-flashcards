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
    title: 'SQL Course',
    href: '/sql',
    description: 'Structured 10-module SQL Learning Path for Data Engineers',
  },
  {
    title: 'Browse Lessons',
    href: '/browse',
    description: 'Browse all data engineering and AI flashcards & lessons',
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
    title: 'Roadmap',
    href: '/roadmap',
  },
  {
    title: 'GitHub',
    href: 'https://github.com/kishorpulagam92/archlab-flashcards',
    external: true,
  },
  {
    title: 'Contribute',
    href: '/contribute',
  },
  {
    title: 'About',
    href: '/about',
  },
  {
    title: 'Contact',
    href: '/contact',
  },
];
