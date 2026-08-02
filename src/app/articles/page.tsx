import { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, ArrowRight, Clock, Sparkles } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Engineering Articles | ArchLab Learn',
  description: 'Deep-dive engineering articles, production incident post-mortems, and performance optimization guides.',
};

export default function ArticlesPage() {
  const articles = [
    {
      title: 'Why SQL Executes Nothing Like You Write It',
      category: 'Database Architecture',
      readTime: '18 min read',
      excerpt: 'Explore the internal mechanics of Cost-Based Optimizers, AST generation, and physical operator execution trees.',
      link: '/sql/module-1-how-sql-actually-thinks/sql-logical-query-processing-order',
    },
    {
      title: 'CDC with Debezium: Building Real-Time Streams',
      category: 'Stream Engineering',
      readTime: '24 min read',
      excerpt: 'How to read database Write-Ahead Logs (WAL) in real-time and stream change vectors into Kafka and Iceberg tables.',
      link: '/sql/module-10-advanced-sql-patterns-real-time-analytics/cdc-stream-processing-debezium',
    },
    {
      title: 'MVCC & Isolation Levels: Preventing Production Outages',
      category: 'Storage Engines',
      readTime: '22 min read',
      excerpt: 'A deep dive into PostgreSQL tuple versions, transaction snapshots, phantom reads, and SSI locks.',
      link: '/sql/module-2-building-a-solid-schema/mvcc-concurrency-isolation-levels',
    },
    {
      title: 'Gaps-and-Islands Pattern in Modern Analytics',
      category: 'Analytical Patterns',
      readTime: '19 min read',
      excerpt: 'How to compute user activity streaks, session breaks, and continuous temporal windows using window difference vectors.',
      link: '/sql/module-6-analytical-sql-window-functions/advanced-window-patterns-gaps-and-islands',
    },
    {
      title: 'B-Tree Index SARGability & Query Performance Tuning',
      category: 'Performance Engineering',
      readTime: '26 min read',
      excerpt: 'Understanding index leaf nodes, composite keys, covering indexes, and function wrapping pitfalls.',
      link: '/sql/module-7-query-tuning-performance-engineering/b-tree-index-internals',
    },
    {
      title: 'Kimball Star Schema vs Data Vault 2.0 Architectural Trade-offs',
      category: 'Data Warehousing',
      readTime: '25 min read',
      excerpt: 'Comparing dimensional modeling with Data Vault 2.0 hubs, links, and satellites for enterprise scale.',
      link: '/sql/module-8-enterprise-data-warehousing-dimensional-modeling/kimball-star-schema-design',
    },
  ];

  return (
    <Container className="py-12 md:py-16 space-y-12 animate-fade-in">
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <Badge
          variant="outline"
          className="px-4 py-1.5 border-accent/30 text-accent bg-accent/10 rounded-full font-semibold text-xs gap-2 mx-auto inline-flex"
        >
          <BookOpen className="w-4 h-4" /> Technical Deep Dives
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          Engineering Articles &amp; Post-Mortems
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Deep-dive technical guides detailing real-world enterprise architectures, query tuning strategies, and database internals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article, idx) => (
          <Link key={idx} href={article.link} className="group block outline-none">
            <Card className="h-full p-6 bg-surface-0 border border-border group-hover:border-accent/40 transition-all flex flex-col justify-between space-y-4 shadow-sm">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-accent uppercase tracking-wider">
                    {article.category}
                  </span>
                  <span className="text-[11px] text-faint flex items-center gap-1 font-mono">
                    <Clock className="w-3 h-3" /> {article.readTime}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs text-accent font-semibold group-hover:translate-x-0.5 transition-transform">
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </Container>
  );
}
