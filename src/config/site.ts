/**
 * Global site configuration for ArchLab Learn.
 * Single source of truth for platform branding, navigation, and SEO metadata.
 */
export const siteConfig = {
  name: 'ArchLab Learn',
  shortName: 'ArchLab',
  tagline: 'Master Enterprise Data Engineering & AI Through Structured Learning Paths.',
  description:
    'Structured learning paths, enterprise architecture blueprints, production-ready examples, and interview preparation for modern data engineers.',
  url: 'https://archlab.dev',
  ogImage: '/images/og-default.png',
  creator: 'ArchLab Engineering Team',
  keywords: [
    'data engineering',
    'enterprise data engineering',
    'data architecture',
    'learning path',
    'Apache Spark',
    'SQL for data engineers',
    'Databricks Academy',
    'Delta Lake',
    'Kafka',
    'Snowflake',
    'Microsoft Fabric',
    'BigQuery',
    'AI engineering',
    'RAG',
    'LLMs',
    'interview preparation',
  ],
  links: {
    github: 'https://github.com/kishorpulagam92/archlab-flashcards',
  },
} as const;

export type SiteConfig = typeof siteConfig;
