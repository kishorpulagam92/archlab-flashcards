/**
 * Navigation configuration for ArchLab Learn.
 * Defines primary header and footer navigation links.
 */

export interface NavItem {
  title: string;
  href: string;
  description?: string;
  external?: boolean;
  badge?: string;
}

export const mainNav: NavItem[] = [
  {
    title: 'Learn',
    href: '/sql',
    description: 'Explore structured learning paths in SQL, Spark, Databricks, and Cloud Data Engineering.',
  },
  {
    title: 'Architecture Blueprints',
    href: '/blueprints',
    description: 'Visual system topologies, query execution pipelines, and data flow architecture.',
  },
  {
    title: 'Interview Prep',
    href: '/interview-prep',
    description: 'Tiered technical interview questions with deep architectural answers.',
  },
  {
    title: 'Articles',
    href: '/articles',
    description: 'Engineering articles, production incident breakdowns, and optimization patterns.',
  },
  {
    title: 'Labs',
    href: '/labs',
    badge: 'Soon',
    description: 'Interactive hands-on SQL & distributed data engineering lab environments.',
  },
  {
    title: 'About',
    href: '/about',
    description: 'Learn about the ArchLab mission, team, and platform roadmap.',
  },
  {
    title: 'Contribute',
    href: '/contribute',
    description: 'Contribution guidelines, authoring standards, and quality checklists.',
  },
];

export const footerNav: NavItem[] = [
  {
    title: 'Learning Paths',
    href: '/sql',
  },
  {
    title: 'Architecture Blueprints',
    href: '/blueprints',
  },
  {
    title: 'Articles',
    href: '/articles',
  },
  {
    title: 'Roadmap',
    href: '/about#roadmap',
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
    title: 'License',
    href: '/about#license',
  },
];
