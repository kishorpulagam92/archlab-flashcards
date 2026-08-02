import { Metadata } from 'next';
import Link from 'next/link';
import { Terminal, Sparkles, Clock, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Hands-on Labs (Coming Soon) | ArchLab Learn',
  description: 'Interactive hands-on SQL and distributed data engineering lab environments in WebAssembly and cloud containers.',
};

export default function LabsPage() {
  const upcomingLabs = [
    {
      title: 'Interactive Query Tuning Lab: Fixing Spill-to-Disk Outages',
      tech: 'DuckDB / WebAssembly',
      level: 'Intermediate',
      description: 'Given a failing query with hash join disk spilling, refactor the joins and memory allocation to run in under 200ms.',
    },
    {
      title: 'Kafka Consumer Group Rebalance Simulator',
      tech: 'Event Streaming',
      level: 'Advanced',
      description: 'Simulate broker network partitions and observe partition reassignment and static group membership behavior.',
    },
    {
      title: 'PostgreSQL MVCC Deadlock Resolution Sandbox',
      tech: 'Database Internals',
      level: 'Senior',
      description: 'Trigger concurrent transaction lock escalations and write deadlock-free UPDATE statements in an interactive sandbox.',
    },
  ];

  return (
    <Container className="py-12 md:py-16 space-y-12 animate-fade-in">
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <Badge
          variant="outline"
          className="px-4 py-1.5 border-accent/30 text-accent bg-accent/10 rounded-full font-semibold text-xs gap-2 mx-auto inline-flex"
        >
          <Sparkles className="w-4 h-4" /> Coming Soon in Q3 2026
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          Interactive Hands-on Labs
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Browser-based sandbox environments running DuckDB, PostgreSQL, and PySpark directly in WebAssembly for zero-setup hands-on practice.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {upcomingLabs.map((lab, idx) => (
          <Card key={idx} className="p-6 bg-surface-0 border border-border space-y-4 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-accent uppercase tracking-wider">
                {lab.tech}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/15 border border-accent/30 text-accent font-bold uppercase font-mono">
                Coming Soon
              </span>
            </div>

            <h3 className="text-lg font-bold text-foreground leading-snug">{lab.title}</h3>

            <p className="text-xs text-muted-foreground leading-relaxed">
              {lab.description}
            </p>

            <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs text-faint font-medium">
              <span>Difficulty: {lab.level}</span>
              <span className="text-accent font-semibold">Q3 2026</span>
            </div>
          </Card>
        ))}
      </div>

      <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-surface-1 border border-border text-center space-y-4 shadow-sm">
        <h3 className="text-xl font-bold text-foreground">Want to help build hands-on labs?</h3>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          ArchLab Learn is 100% open-source. Join our GitHub authoring community to build WebAssembly DuckDB lab exercises.
        </p>
        <Link
          href="/contribute"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-accent text-white font-semibold text-xs hover:bg-accent-hover transition-colors shadow-glow"
        >
          <span>Join Authoring Community</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </Container>
  );
}
