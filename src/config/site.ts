/**
 * Global site configuration.
 * Single source of truth for site metadata used across layouts, SEO, and components.
 */
export const siteConfig = {
  name: 'ArchLab Flashcards',
  shortName: 'ArchLab',
  description:
    'Master Data Engineering, Data Architecture, Analytics Engineering, and AI concepts through concise, visual, and interactive flashcards.',
  url: 'https://archlab.dev',
  ogImage: '/images/og-default.png',
  creator: 'ArchLab',
  keywords: [
    'data engineering',
    'data architecture',
    'analytics engineering',
    'AI engineering',
    'flashcards',
    'learning',
    'interview prep',
    'Apache Spark',
    'SQL',
    'Databricks',
    'Snowflake',
    'Kafka',
    'data modeling',
  ],
  links: {
    github: 'https://github.com/archlab/flashcards',
  },
} as const;

export type SiteConfig = typeof siteConfig;
