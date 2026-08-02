import Link from 'next/link';
import {
  Network,
  Award,
  HeartHandshake,
  MapPin,
  GitPullRequest,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Cpu,
  Layers,
  Terminal,
  BookOpen,
} from 'lucide-react';
import { Container } from '@/components/layout';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

// 5. Architecture Blueprints Section
export function HomeBlueprintsSection() {
  const blueprints = [
    {
      title: 'SQL Physical Query Processing Engine',
      category: 'Database Internals',
      description: 'AST parsing, Cost-Based Optimizer (CBO) evaluation, Hash Join operators, and Buffer Pool streaming.',
      link: '/sql/module-1-how-sql-actually-thinks/sql-logical-query-processing-order#diagram',
    },
    {
      title: 'CDC Real-Time Stream Processing Topology',
      category: 'Stream Engineering',
      description: 'Debezium WAL reader, Kafka Event Log partitioning, Flink stateful aggregations, and Iceberg Lakehouse sink.',
      link: '/sql/module-10-advanced-sql-patterns-real-time-analytics/cdc-stream-processing-debezium#diagram',
    },
    {
      title: 'MVCC Concurrency & Isolation Levels',
      category: 'Storage Engines',
      description: 'PostgreSQL Multi-Version Concurrency Control (MVCC) tuples, transaction snapshots, deadlocks, and SSI locks.',
      link: '/sql/module-2-building-a-solid-schema/mvcc-concurrency-isolation-levels#diagram',
    },
  ];

  return (
    <section className="py-16 md:py-20 border-b border-border bg-surface-0/40">
      <Container className="space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="space-y-2">
            <Badge
              variant="outline"
              className="px-3.5 py-1 border-accent/30 text-accent bg-accent/10 rounded-full text-xs font-semibold gap-1.5"
            >
              <Network className="w-3.5 h-3.5" /> Visual Topologies
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Architecture Blueprints
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Explore physical execution trees, memory allocations, partition topologies, and system data flows.
            </p>
          </div>

          <Link
            href="/blueprints"
            className="px-4 py-2 rounded-xl bg-surface-1 border border-border hover:border-accent/40 font-semibold text-xs text-foreground transition-all flex items-center gap-1.5 shadow-sm"
          >
            <span>All Architecture Blueprints</span>
            <ArrowRight className="w-3.5 h-3.5 text-accent" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blueprints.map((bp, idx) => (
            <Link key={idx} href={bp.link} className="group block outline-none">
              <Card className="h-full p-6 bg-surface-0 border border-border group-hover:border-accent/40 transition-all flex flex-col justify-between space-y-4 shadow-sm">
                <div className="space-y-3">
                  <span className="text-xs font-mono font-bold text-accent uppercase tracking-wider">
                    {bp.category}
                  </span>
                  <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors leading-snug">
                    {bp.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                    {bp.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs text-accent font-semibold group-hover:translate-x-0.5 transition-transform">
                  <span>Explore Blueprint</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

// 6. Interview Preparation Section
export function HomeInterviewSection() {
  return (
    <section className="py-16 md:py-20 border-b border-border">
      <Container className="space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="space-y-2">
            <Badge
              variant="outline"
              className="px-3.5 py-1 border-accent/30 text-accent bg-accent/10 rounded-full text-xs font-semibold gap-1.5"
            >
              <Award className="w-3.5 h-3.5" /> Interview Prep
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Tiered Technical Interview Prep
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              170+ tiered technical questions with candidate traps, architectural answers, and follow-up topics.
            </p>
          </div>

          <Link
            href="/interview-prep"
            className="px-4 py-2 rounded-xl bg-surface-1 border border-border hover:border-accent/40 font-semibold text-xs text-foreground transition-all flex items-center gap-1.5 shadow-sm"
          >
            <span>Practice All Interview Questions</span>
            <ArrowRight className="w-3.5 h-3.5 text-accent" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 bg-surface-0 border border-border space-y-3 shadow-sm">
            <span className="text-xs font-mono font-bold text-success uppercase">Beginner Tier</span>
            <h3 className="font-bold text-base text-foreground">Query Execution Order &amp; Basics</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              &ldquo;Why can you not reference a SELECT column alias inside a WHERE clause in SQL?&rdquo;
            </p>
          </Card>

          <Card className="p-6 bg-surface-0 border border-border space-y-3 shadow-sm">
            <span className="text-xs font-mono font-bold text-accent uppercase">Intermediate Tier</span>
            <h3 className="font-bold text-base text-foreground">Window Functions &amp; Index SARGability</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              &ldquo;Why does wrapping an indexed column in a function like WHERE UPPER(email) invalidate B-Tree scans?&rdquo;
            </p>
          </Card>

          <Card className="p-6 bg-surface-0 border border-border space-y-3 shadow-sm">
            <span className="text-xs font-mono font-bold text-warning uppercase">Senior Tier</span>
            <h3 className="font-bold text-base text-foreground">MVCC, CDC &amp; Distributed Shuffling</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              &ldquo;How does Debezium guarantee at-least-once log processing during Kafka broker restarts?&rdquo;
            </p>
          </Card>
        </div>
      </Container>
    </section>
  );
}

// 7. Open Source Philosophy Section
export function HomeOpenSourceSection() {
  return (
    <section className="py-16 md:py-20 border-b border-border bg-surface-0/40">
      <Container className="space-y-6 max-w-4xl text-center">
        <Badge
          variant="outline"
          className="px-3.5 py-1 border-accent/30 text-accent bg-accent/10 rounded-full text-xs font-semibold gap-1.5 mx-auto inline-flex"
        >
          <HeartHandshake className="w-3.5 h-3.5" /> Open Source Philosophy
        </Badge>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          100% Free &amp; Community Driven
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          We believe world-class technical education should be freely accessible to every engineer. ArchLab is CC BY-SA licensed and maintained openly on GitHub.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/about"
            className="px-6 py-3 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-colors flex items-center gap-2 shadow-glow"
          >
            <span>Read Our Mission &amp; Vision</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

// 8. Roadmap Section
export function HomeRoadmapSection() {
  const phases = [
    { name: 'Phase 1 (Live)', label: 'SQL for Enterprise Data Engineering', status: 'Complete' },
    { name: 'Phase 2 (Q3 2026)', label: 'Apache Spark & PySpark Masterclass', status: 'In Progress' },
    { name: 'Phase 3 (Q3 2026)', label: 'Databricks Academy & Delta Lake', status: 'Planned' },
    { name: 'Phase 4 (Q4 2026)', label: 'Apache Kafka & Real-Time Event Streaming', status: 'Planned' },
  ];

  return (
    <section className="py-16 md:py-20 border-b border-border">
      <Container className="space-y-8 max-w-4xl">
        <div className="space-y-2 text-center">
          <Badge
            variant="outline"
            className="px-3.5 py-1 border-accent/30 text-accent bg-accent/10 rounded-full text-xs font-semibold gap-1.5 mx-auto inline-flex"
          >
            <MapPin className="w-3.5 h-3.5" /> Platform Roadmap
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Upcoming Learning Paths
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {phases.map((p, i) => (
            <div key={i} className="p-4 sm:p-5 rounded-2xl bg-surface-0 border border-border space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-accent font-bold">{p.name}</span>
                <span className="px-2 py-0.5 rounded-full bg-surface-2 text-faint text-[10px]">{p.status}</span>
              </div>
              <h4 className="text-sm font-bold text-foreground">{p.label}</h4>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

// 9. Community & Contributing Section
export function HomeContributingSection() {
  return (
    <section className="py-16 md:py-20">
      <Container className="space-y-6 max-w-4xl text-center">
        <Badge
          variant="outline"
          className="px-3.5 py-1 border-accent/30 text-accent bg-accent/10 rounded-full text-xs font-semibold gap-1.5 mx-auto inline-flex"
        >
          <GitPullRequest className="w-3.5 h-3.5" /> Community Authoring
        </Badge>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          Contribute to ArchLab Learn
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Help author MDX lessons, refine Mermaid architecture diagrams, or write tiered interview questions.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/contribute"
            className="px-6 py-3 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-colors flex items-center gap-2 shadow-glow"
          >
            <span>View Contribution Guidelines</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
