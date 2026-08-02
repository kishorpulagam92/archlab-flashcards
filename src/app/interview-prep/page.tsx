import { Metadata } from 'next';
import Link from 'next/link';
import { Award, ArrowRight, CheckCircle2, GraduationCap, Sparkles } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Interview Preparation | ArchLab Learn',
  description: '170+ tiered technical interview questions (Beginner, Intermediate, Senior) with deep architectural answers for data engineering candidates.',
};

export default function InterviewPrepPage() {
  const categories = [
    {
      title: 'Query Processing & Logical Order',
      count: '18 Questions',
      level: 'Beginner → Intermediate',
      sample: 'Why can you not reference a SELECT column alias inside a WHERE clause?',
      link: '/sql/module-1-how-sql-actually-thinks/sql-logical-query-processing-order#interview-qa',
    },
    {
      title: 'Relational Join Topology & Fan Traps',
      count: '24 Questions',
      level: 'Intermediate → Advanced',
      sample: 'How do you detect and prevent metric multiplication caused by fan traps in multi-table JOINs?',
      link: '/sql/module-3-assembling-data-joins-set-operations/inner-join-fundamentals#interview-qa',
    },
    {
      title: 'Window Functions & Gaps-and-Islands',
      count: '22 Questions',
      level: 'Advanced',
      sample: 'Write a query to find consecutive active streaks using LAG() and DENSE_RANK() difference vectors.',
      link: '/sql/module-6-analytical-sql-window-functions/advanced-window-patterns-gaps-and-islands#interview-qa',
    },
    {
      title: 'B-Tree Indexing & SARGable Predicates',
      count: '26 Questions',
      level: 'Intermediate → Senior',
      sample: 'Why does WHERE UPPER(email) = "USER@DOMAIN.COM" invalidate a B-Tree index scan?',
      link: '/sql/module-7-query-tuning-performance-engineering/b-tree-index-internals#interview-qa',
    },
    {
      title: 'MVCC Concurrency & Lock Escalation',
      count: '20 Questions',
      level: 'Senior',
      sample: 'What is the difference between Read Committed and Serializable Snapshot Isolation in PostgreSQL?',
      link: '/sql/module-2-building-a-solid-schema/mvcc-concurrency-isolation-levels#interview-qa',
    },
    {
      title: 'CDC Real-Time Stream Processing',
      count: '16 Questions',
      level: 'Senior',
      sample: 'How does Debezium guarantee at-least-once log processing during Kafka broker restarts?',
      link: '/sql/module-10-advanced-sql-patterns-real-time-analytics/cdc-stream-processing-debezium#interview-qa',
    },
  ];

  return (
    <Container className="py-12 md:py-16 space-y-12 animate-fade-in">
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <Badge
          variant="outline"
          className="px-4 py-1.5 border-accent/30 text-accent bg-accent/10 rounded-full font-semibold text-xs gap-2 mx-auto inline-flex"
        >
          <Award className="w-4 h-4" /> Career &amp; Technical Preparation
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          Data Engineering Interview Prep
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Master 170+ tiered technical interview questions (Beginner, Intermediate, Senior) complete with architectural answers, common candidate traps, and follow-up topics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, idx) => (
          <Link key={idx} href={cat.link} className="group block outline-none">
            <Card className="h-full p-6 bg-surface-0 border border-border group-hover:border-accent/40 transition-all flex flex-col justify-between space-y-4 shadow-sm">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-accent uppercase tracking-wider">
                    {cat.count}
                  </span>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-surface-2 border border-border text-faint font-medium">
                    {cat.level}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors leading-snug">
                  {cat.title}
                </h3>
                <p className="text-xs text-muted-foreground italic leading-relaxed">
                  &ldquo;{cat.sample}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs text-accent font-semibold group-hover:translate-x-0.5 transition-transform">
                <span>Practice Questions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </Container>
  );
}
