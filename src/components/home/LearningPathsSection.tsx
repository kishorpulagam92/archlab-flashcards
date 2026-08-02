'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Layers, Sparkles, CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/layout';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

export interface LearningPathCardData {
  slug: string;
  name: string;
  categorySlug: string;
  description: string;
  difficulty: string;
  lessonsCount: number;
  learningTime: string;
  status: 'live' | 'preview';
  accentColor: string; // Tailwind color token or OKLCH reference
  icon: string;
  badge: string;
}

const learningPathsData: LearningPathCardData[] = [
  {
    slug: 'sql',
    name: 'SQL for Data Engineers',
    categorySlug: 'sql',
    description: 'Master query execution order, relational joins, window functions, query performance, SCDs, MVCC, and real-time CDC.',
    difficulty: 'Beginner → Expert',
    lessonsCount: 58,
    learningTime: '~23 hrs (10 Modules)',
    status: 'live',
    accentColor: 'from-[oklch(0.65_0.18_260/0.15)] to-transparent border-[oklch(0.65_0.18_260/0.30)] text-[oklch(0.65_0.18_260)]',
    icon: '⚡',
    badge: 'Flagship Path',
  },
  {
    slug: 'spark',
    name: 'Apache Spark',
    categorySlug: 'spark',
    description: 'PySpark DataFrames, Catalyst Optimizer, Tungsten Execution, Memory Management, Shuffling, and Structured Streaming.',
    difficulty: 'Intermediate → Advanced',
    lessonsCount: 45,
    learningTime: '~18 hrs (12 Modules)',
    status: 'preview',
    accentColor: 'from-[oklch(0.68_0.18_30/0.15)] to-transparent border-[oklch(0.68_0.18_30/0.30)] text-[oklch(0.68_0.18_30)]',
    icon: '🔥',
    badge: 'Coming Soon',
  },
  {
    slug: 'databricks',
    name: 'Databricks Academy',
    categorySlug: 'databricks',
    description: 'Delta Live Tables, Unity Catalog Governance, Auto Loader, Lakehouse Architecture, and MLflow Integration.',
    difficulty: 'Intermediate → Advanced',
    lessonsCount: 32,
    learningTime: '~15 hrs (8 Modules)',
    status: 'preview',
    accentColor: 'from-[oklch(0.65_0.20_15/0.15)] to-transparent border-[oklch(0.65_0.20_15/0.30)] text-[oklch(0.65_0.20_15)]',
    icon: '🧱',
    badge: 'Coming Soon',
  },
  {
    slug: 'kafka',
    name: 'Apache Kafka',
    categorySlug: 'kafka',
    description: 'Topics, Partitions, Consumer Groups, Producer Acks, Log Compaction, Schema Registry, and Kafka Streams.',
    difficulty: 'Advanced',
    lessonsCount: 24,
    learningTime: '~12 hrs (6 Modules)',
    status: 'preview',
    accentColor: 'from-[oklch(0.60_0.15_310/0.15)] to-transparent border-[oklch(0.60_0.15_310/0.30)] text-[oklch(0.60_0.15_310)]',
    icon: '🚀',
    badge: 'Coming Soon',
  },
  {
    slug: 'delta-lake',
    name: 'Delta Lake & Iceberg',
    categorySlug: 'delta-lake',
    description: 'ACID Transactions, Time Travel, Log File Protocol, Compaction, Z-Ordering, and Open Table Formats.',
    difficulty: 'Intermediate → Advanced',
    lessonsCount: 20,
    learningTime: '~10 hrs (5 Modules)',
    status: 'preview',
    accentColor: 'from-[oklch(0.65_0.20_180/0.15)] to-transparent border-[oklch(0.65_0.20_180/0.30)] text-[oklch(0.65_0.20_180)]',
    icon: '💎',
    badge: 'Coming Soon',
  },
  {
    slug: 'adf',
    name: 'Azure Data Factory',
    categorySlug: 'adf',
    description: 'Pipelines, Data Flows, Integration Runtimes, Trigger Scheduling, and Enterprise Hybrid Ingestion.',
    difficulty: 'Intermediate',
    lessonsCount: 22,
    learningTime: '~10 hrs (6 Modules)',
    status: 'preview',
    accentColor: 'from-[oklch(0.68_0.18_210/0.15)] to-transparent border-[oklch(0.68_0.18_210/0.30)] text-[oklch(0.68_0.18_210)]',
    icon: '☁️',
    badge: 'Coming Soon',
  },
  {
    slug: 'fabric',
    name: 'Microsoft Fabric',
    categorySlug: 'fabric',
    description: 'OneLake, Synapse Data Engineering, Real-Time Intelligence, Direct Lake Power BI, and Data Factory Items.',
    difficulty: 'Intermediate → Advanced',
    lessonsCount: 26,
    learningTime: '~12 hrs (7 Modules)',
    status: 'preview',
    accentColor: 'from-[oklch(0.70_0.16_160/0.15)] to-transparent border-[oklch(0.70_0.16_160/0.30)] text-[oklch(0.70_0.16_160)]',
    icon: '🏢',
    badge: 'Coming Soon',
  },
  {
    slug: 'snowflake',
    name: 'Snowflake Architecture',
    categorySlug: 'snowflake',
    description: 'Multi-Cluster Virtual Warehouses, Micro-Partitions, Zero-Copy Cloning, Streams, Tasks, and Data Sharing.',
    difficulty: 'Intermediate → Expert',
    lessonsCount: 30,
    learningTime: '~14 hrs (8 Modules)',
    status: 'preview',
    accentColor: 'from-[oklch(0.72_0.16_220/0.15)] to-transparent border-[oklch(0.72_0.16_220/0.30)] text-[oklch(0.72_0.16_220)]',
    icon: '❄️',
    badge: 'Coming Soon',
  },
  {
    slug: 'bigquery',
    name: 'Google BigQuery',
    categorySlug: 'bigquery',
    description: 'Dremel Architecture, Partitioning, Clustering, BigQuery ML, Materialized Views, and Slots Management.',
    difficulty: 'Intermediate → Expert',
    lessonsCount: 28,
    learningTime: '~13 hrs (8 Modules)',
    status: 'preview',
    accentColor: 'from-[oklch(0.65_0.14_50/0.15)] to-transparent border-[oklch(0.65_0.14_50/0.30)] text-[oklch(0.65_0.14_50)]',
    icon: '📊',
    badge: 'Coming Soon',
  },
];

export function LearningPathsSection() {
  const [completedLessons, setCompletedLessons] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const stored = localStorage.getItem('archlab_learning_progress');
      if (stored) {
        setCompletedLessons(JSON.parse(stored));
      }
    } catch {
      // Ignore
    }
  }, []);

  // Compute SQL progress
  let sqlCompleted = 0;
  Object.keys(completedLessons).forEach((key) => {
    if (key.startsWith('sql/')) sqlCompleted += 1;
  });
  const sqlPercent = Math.round((sqlCompleted / 58) * 100);

  return (
    <section className="py-16 md:py-20">
      <Container className="space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <Badge
              variant="outline"
              className="px-3 py-1 border-accent/30 text-accent bg-accent/10 rounded-full text-xs font-semibold gap-1.5"
            >
              <Layers className="w-3.5 h-3.5" /> Enterprise Curriculum
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Structured Learning Paths
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Step-by-step role-based learning tracks modeled after Microsoft Learn, Databricks Academy, and Google Cloud Skills Boost.
            </p>
          </div>

          <Link href="/sql" className="text-sm font-semibold text-accent hover:text-accent-hover transition-colors flex items-center gap-1">
            <span>View SQL Syllabus</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Learning Paths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {learningPathsData.map((path) => {
            const isSql = path.slug === 'sql';
            const targetHref = isSql ? '/sql' : `/categories/${path.categorySlug}`;

            return (
              <div
                key={path.slug}
                className={cn(
                  'rounded-2xl border bg-gradient-to-br p-6 flex flex-col justify-between space-y-5 transition-all duration-200 group',
                  path.accentColor
                )}
              >
                <div className="space-y-3">
                  {/* Top Bar: Icon, Badge, Progress */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{path.icon}</span>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-surface-1 border border-border text-faint font-medium">
                        {path.difficulty}
                      </span>
                    </div>

                    <span
                      className={cn(
                        'text-xs px-2.5 py-0.5 rounded-full font-semibold border',
                        isSql
                          ? 'bg-accent/15 border-accent/30 text-accent'
                          : 'bg-surface-2 border-border text-faint'
                      )}
                    >
                      {path.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors leading-snug">
                    {path.name}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {path.description}
                  </p>
                </div>

                {/* Card Footer: Metadata & Progress */}
                <div className="pt-4 border-t border-border/50 space-y-4">
                  <div className="flex items-center justify-between text-xs text-faint">
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-accent" /> {path.lessonsCount} Lessons
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {path.learningTime}
                    </span>
                  </div>

                  {/* SQL Progress indicator */}
                  {isSql && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] text-faint">
                        <span className="flex items-center gap-1 text-accent font-medium">
                          <CheckCircle2 className="w-3 h-3 text-accent" /> {sqlCompleted} of 58 Completed
                        </span>
                        <span className="font-mono text-accent font-bold">{sqlPercent}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-surface-2 overflow-hidden">
                        <div
                          className="h-full bg-accent rounded-full transition-all duration-300"
                          style={{ width: `${sqlPercent}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* CTA Link */}
                  <Link
                    href={targetHref}
                    className={cn(
                      'w-full py-2.5 px-4 rounded-xl font-semibold text-xs transition-all flex items-center justify-between shadow-sm',
                      isSql
                        ? 'bg-accent text-white hover:bg-accent-hover shadow-glow'
                        : 'bg-surface-1 border border-border text-foreground hover:border-accent/40'
                    )}
                  >
                    <span>{isSql ? 'Explore SQL Path' : 'Browse Category'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
