import { Metadata } from 'next';
import Link from 'next/link';
import { Network, ArrowRight, Layers, Cpu, Database, Zap } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Architecture Blueprints | ArchLab Learn',
  description: 'Visual system topologies, query execution pipelines, and data flow architecture diagrams for enterprise data engineering.',
};

export default function BlueprintsPage() {
  const blueprints = [
    {
      title: 'SQL Physical Query Processing Engine',
      category: 'Database Internals',
      description: 'Step-by-step memory allocation, AST parsing, Cost-Based Optimizer (CBO) evaluation, Hash Join operators, and Buffer Pool streaming.',
      tech: 'SQL / Relational DBs',
      link: '/sql/module-1-how-sql-actually-thinks/sql-logical-query-processing-order#diagram',
    },
    {
      title: 'CDC Real-Time Stream Processing Topology',
      category: 'Stream Engineering',
      description: 'Debezium WAL reader, Kafka Event Log partitioning, Flink stateful aggregations, and Iceberg Lakehouse sink topology.',
      tech: 'Debezium / Kafka / Iceberg',
      link: '/sql/module-10-advanced-sql-patterns-real-time-analytics/cdc-stream-processing-debezium#diagram',
    },
    {
      title: 'MVCC Concurrency & Isolation Levels',
      category: 'Storage Engines',
      description: 'PostgreSQL Multi-Version Concurrency Control (MVCC) tuples, transaction snapshots, deadlocks, and SSI serializable isolation.',
      tech: 'PostgreSQL Internals',
      link: '/sql/module-2-building-a-solid-schema/mvcc-concurrency-isolation-levels#diagram',
    },
    {
      title: 'Window Functions Frame & Partition Memory Layout',
      category: 'Analytical Engine',
      description: 'Memory layout of PARTITION BY frames, ORDER BY sort windows, and running sum accumulation vectors.',
      tech: 'Analytical SQL',
      link: '/sql/module-6-analytical-sql-window-functions/window-functions-fundamentals-over-clause#diagram',
    },
    {
      title: 'Kimball Star Schema vs Data Vault 2.0 Topology',
      category: 'Data Warehousing',
      description: 'Hubs, Links, Satellites, Fact Tables, Dimension Tables, and Bridge Tables architecture for enterprise EDWs.',
      tech: 'Dimensional Modeling',
      link: '/sql/module-8-enterprise-data-warehousing-dimensional-modeling/kimball-star-schema-design#diagram',
    },
    {
      title: 'Cost-Based Optimizer Index SARGability Flow',
      category: 'Query Optimization',
      description: 'B-Tree index leaf page traversal, covering index scans, heap fetches, and table scan fallback thresholds.',
      tech: 'Indexing Internals',
      link: '/sql/module-7-query-tuning-performance-engineering/b-tree-index-internals#diagram',
    },
  ];

  return (
    <Container className="py-12 md:py-16 space-y-12 animate-fade-in">
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <Badge
          variant="outline"
          className="px-4 py-1.5 border-accent/30 text-accent bg-accent/10 rounded-full font-semibold text-xs gap-2 mx-auto inline-flex"
        >
          <Network className="w-4 h-4" /> System Topologies
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          Enterprise Architecture Blueprints
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          High-resolution Mermaid diagrams illustrating physical execution steps, memory allocations, partition pruning, and data flows.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blueprints.map((bp, idx) => (
          <Link key={idx} href={bp.link} className="group block outline-none">
            <Card className="h-full p-6 bg-surface-0 border-border group-hover:border-accent/40 transition-all flex flex-col justify-between space-y-4 shadow-sm">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-accent uppercase tracking-wider">
                    {bp.category}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-surface-2 border border-border text-faint font-mono">
                    {bp.tech}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors leading-snug">
                  {bp.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                  {bp.description}
                </p>
              </div>

              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs text-accent font-semibold group-hover:translate-x-0.5 transition-transform">
                <span>View Blueprint &amp; Flow</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </Container>
  );
}
