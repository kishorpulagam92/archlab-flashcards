import type { Category } from '@/types';

/**
 * Category registry.
 * Master list of all flashcard categories with metadata.
 */
export const categories: Category[] = [
  {
    slug: 'sql',
    title: 'SQL',
    description: 'Master SQL fundamentals, advanced queries, window functions, and optimization techniques.',
    icon: 'database',
    color: 'var(--color-cat-sql)',
    cardCount: 0,
  },
  {
    slug: 'spark',
    title: 'Spark',
    description: 'Learn Spark architecture, RDDs, DataFrames, Catalyst optimizer, and performance tuning.',
    icon: 'flame',
    color: 'var(--color-cat-spark)',
    cardCount: 0,
  },
  {
    slug: 'databricks',
    title: 'Databricks',
    description: 'Deep dive into Databricks platform, Unity Catalog, workflows, and lakehouse architecture.',
    icon: 'zap',
    color: 'var(--color-cat-databricks)',
    cardCount: 0,
  },
  {
    slug: 'delta-lake',
    title: 'Delta Lake',
    description: 'Understand ACID transactions, time travel, file compaction, and open table formats.',
    icon: 'layers',
    color: 'var(--color-cat-delta)',
    cardCount: 0,
  },
  {
    slug: 'kafka',
    title: 'Kafka',
    description: 'Understand event streaming, topics, partitions, consumer groups, and exactly-once semantics.',
    icon: 'radio',
    color: 'var(--color-cat-kafka)',
    cardCount: 0,
  },
  {
    slug: 'azure-data-factory',
    title: 'Azure Data Factory',
    description: 'Learn cloud data integration pipelines, activities, mapping data flows, and triggers.',
    icon: 'workflow',
    color: 'var(--color-cat-adf)',
    cardCount: 0,
  },
  {
    slug: 'data-modeling',
    title: 'Data Modeling',
    description: 'Understand star schemas, snowflake schemas, data vault, and dimensional modeling.',
    icon: 'boxes',
    color: 'var(--color-cat-modeling)',
    cardCount: 0,
  },
  {
    slug: 'streaming',
    title: 'Streaming',
    description: 'Explore real-time event processing, windowing, stateful operations, and CDC patterns.',
    icon: 'activity',
    color: 'var(--color-cat-streaming)',
    cardCount: 0,
  },
  {
    slug: 'ai-engineering',
    title: 'AI',
    description: 'Explore LLMs, RAG architecture, vector databases, ML pipelines, and AI infrastructure.',
    icon: 'brain',
    color: 'var(--color-cat-ai)',
    cardCount: 0,
  },
  {
    slug: 'data-warehousing',
    title: 'Data Warehousing',
    description: 'Explore warehouse design, ETL patterns, slowly changing dimensions, and partitioning.',
    icon: 'warehouse',
    color: 'var(--color-cat-warehouse)',
    cardCount: 0,
  },
  {
    slug: 'snowflake',
    title: 'Snowflake',
    description: 'Learn Snowflake architecture, virtual warehouses, time travel, and data sharing.',
    icon: 'snowflake',
    color: 'var(--color-cat-snowflake)',
    cardCount: 0,
  },
  {
    slug: 'airflow',
    title: 'Apache Airflow',
    description: 'Master DAGs, operators, sensors, XComs, and workflow orchestration patterns.',
    icon: 'wind',
    color: 'var(--color-cat-airflow)',
    cardCount: 0,
  },
  {
    slug: 'data-governance',
    title: 'Data Governance',
    description: 'Learn data quality, lineage, cataloging, access control, and compliance frameworks.',
    icon: 'shield',
    color: 'var(--color-cat-governance)',
    cardCount: 0,
  },
];

/**
 * Get featured categories matching the exact requested home page order
 */
export function getFeaturedCategoriesSlugs(): string[] {
  return [
    'sql',
    'spark',
    'databricks',
    'delta-lake',
    'kafka',
    'azure-data-factory',
    'data-modeling',
    'streaming',
    'ai-engineering',
  ];
}

/**
 * Get a category by slug (supports alias normalization e.g. apache-spark -> spark).
 */
export function getCategoryBySlug(slug: string): Category | undefined {
  const normalized = slug === 'apache-spark' ? 'spark' : slug;
  return categories.find((cat) => cat.slug === normalized || cat.slug === slug);
}

/**
 * Get all category slugs (for static path generation).
 */
export function getAllCategorySlugs(): string[] {
  return categories.map((cat) => cat.slug);
}
