import { Metadata } from 'next';
import Link from 'next/link';
import {
  Sparkles,
  Target,
  Compass,
  Lightbulb,
  MapPin,
  Cpu,
  HeartHandshake,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Layers,
  Code2,
  Database,
  Flame,
} from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'About ArchLab | Enterprise Data Engineering & AI Platform',
  description: 'The story, mission, vision, roadmap, technology stack, and open source philosophy behind ArchLab.',
};

export default function AboutPage() {
  const roadmapItems = [
    {
      phase: 'Phase 1 · Live Now',
      title: 'SQL for Enterprise Data Engineers',
      status: 'Active & Complete',
      details: '10 Modules, 58 Lessons, 23+ Hours of structured learning covering query execution order, indexing, window functions, and CDC stream processing.',
      highlight: true,
    },
    {
      phase: 'Phase 2 · Q3 2026',
      title: 'Apache Spark & PySpark Masterclass',
      status: 'In Active Authoring',
      details: 'Catalyst Optimizer, Tungsten Execution Engine, Shuffling & Partitioning, Structured Streaming, and Memory Tuning.',
      highlight: false,
    },
    {
      phase: 'Phase 3 · Q3 2026',
      title: 'Databricks & Lakehouse Architecture',
      status: 'Planned',
      details: 'Delta Live Tables (DLT), Unity Catalog Governance, Auto Loader, Liquid Clustering, and Medallion Architecture.',
      highlight: false,
    },
    {
      phase: 'Phase 4 · Q4 2026',
      title: 'Apache Kafka & Real-Time Event Streaming',
      status: 'Planned',
      details: 'Partition Allocation, Consumer Groups, Log Compaction, Schema Registry, and Exactly-Once Semantics (EOS).',
      highlight: false,
    },
    {
      phase: 'Phase 5 · Q4 2026',
      title: 'Cloud Data Warehouses (Snowflake, BigQuery, Fabric)',
      status: 'Planned',
      details: 'Virtual Warehouses, Micro-partitoning, Zero-Copy Cloning, BigQuery Dremel engine, and Microsoft OneLake.',
      highlight: false,
    },
  ];

  const techStack = [
    { name: 'Next.js 16 (App Router)', role: 'React framework with Turbopack for ultra-fast server-side rendering and static page generation.' },
    { name: 'TypeScript', role: 'Strict static type safety ensuring robust frontend data structures and component contracts.' },
    { name: 'Tailwind CSS & OKLCH Colors', role: 'Custom dark-first styling system using perceptual OKLCH color spaces for crisp visual contrast.' },
    { name: 'MDX Content Engine', role: 'Markdown with React components allowing rich architectural callouts and interactive diagrams.' },
    { name: 'Mermaid.js', role: 'Declarative diagramming engine producing crisp, vector-rendered physical execution flow blueprints.' },
    { name: 'Lucide Icons', role: 'Clean, modern SVG iconography suite for visual clarity across components.' },
  ];

  return (
    <Container className="py-12 md:py-16 space-y-16 animate-fade-in">
      {/* Hero Header */}
      <div className="relative rounded-3xl border border-accent/25 bg-gradient-to-br from-surface-0 via-surface-1 to-surface-0 p-8 sm:p-12 overflow-hidden shadow-sm space-y-6 max-w-4xl mx-auto text-center">
        <div className="absolute top-0 right-1/2 translate-x-1/2 w-96 h-96 bg-accent/15 blur-[120px] rounded-full pointer-events-none" />

        <Badge
          variant="outline"
          className="px-4 py-1.5 border-accent/30 text-accent bg-accent/10 rounded-full font-semibold text-xs gap-2 mx-auto inline-flex"
        >
          <Sparkles className="w-4 h-4" />
          The ArchLab Story
        </Badge>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
          Democratizing Enterprise Data Engineering &amp; AI Architecture
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
          ArchLab was created to bridge the massive gap between shallow syntax tutorials and the complex realities of high-throughput production data platforms.
        </p>
      </div>

      {/* The Story & Why Project Exists */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="p-8 bg-surface-0 border-border space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent">
            <BookOpen className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">The ArchLab Story</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            ArchLab began as an internal repository of architectural cheat sheets, production incident post-mortems, and query optimization notes compiled by senior data engineers.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We realized that existing courses either focused purely on elementary syntax (`SELECT * FROM table`) or locked enterprise insights behind expensive paywalls. We open-sourced ArchLab to give every engineer a world-class, structured learning platform.
          </p>
        </Card>

        <Card className="p-8 bg-surface-0 border-border space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-warning/15 border border-warning/30 flex items-center justify-center text-warning">
            <Lightbulb className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Why This Project Exists</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Modern enterprise data engineering demands deep physical intuition. Engineers must understand Cost-Based Optimizers, memory allocations, B-Tree index selectivity, and concurrency isolation.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            ArchLab breaks down complex distributed systems into digestible, battle-tested visual blueprints and step-by-step execution flows that translate directly into production success.
          </p>
        </Card>
      </div>

      {/* Mission & Vision */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-3xl bg-accent/10 border border-accent/20 space-y-4">
          <div className="flex items-center gap-3 text-accent font-bold text-lg">
            <Target className="w-6 h-6" />
            <span>Our Mission</span>
          </div>
          <p className="text-base text-foreground leading-relaxed">
            To empower software and data engineers worldwide to design, build, and optimize fault-tolerant, scalable, and high-performance enterprise data platforms through rigorous, open-source education.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-surface-1 border border-border space-y-4">
          <div className="flex items-center gap-3 text-foreground font-bold text-lg">
            <Compass className="w-6 h-6 text-accent" />
            <span>Our Vision</span>
          </div>
          <p className="text-base text-muted-foreground leading-relaxed">
            To become the premier global open-source standard for data engineering, cloud data warehousing, real-time event streaming, and AI infrastructure training.
          </p>
        </div>
      </div>

      {/* Curriculum Roadmap */}
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <Badge variant="outline" className="px-3.5 py-1 border-accent/30 text-accent bg-accent/10 rounded-full text-xs font-semibold">
            <MapPin className="w-3.5 h-3.5" /> Platform Roadmap
          </Badge>
          <h2 className="text-3xl font-extrabold text-foreground">Platform Expansion Roadmap</h2>
          <p className="text-sm text-muted-foreground">Our planned expansion across core enterprise technologies</p>
        </div>

        <div className="space-y-4">
          {roadmapItems.map((item, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border transition-all space-y-2 ${
                item.highlight
                  ? 'bg-surface-0 border-accent/40 shadow-sm'
                  : 'bg-surface-0/60 border-border'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-accent">{item.phase}</span>
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                    item.highlight
                      ? 'bg-success/20 text-success border border-success/30'
                      : 'bg-surface-2 text-faint border border-border'
                  }`}
                >
                  {item.status}
                </span>
              </div>
              <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {item.details}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Technology Stack */}
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <Badge variant="outline" className="px-3.5 py-1 border-accent/30 text-accent bg-accent/10 rounded-full text-xs font-semibold">
            <Cpu className="w-3.5 h-3.5" /> Architecture
          </Badge>
          <h2 className="text-3xl font-extrabold text-foreground">Technology Stack</h2>
          <p className="text-sm text-muted-foreground">Built for extreme speed, accessibility, and modern developer experience</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {techStack.map((tech, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-surface-1 border border-border space-y-1.5">
              <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Code2 className="w-4 h-4 text-accent" />
                <span>{tech.name}</span>
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {tech.role}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Open Source Philosophy */}
      <div className="max-w-4xl mx-auto p-8 rounded-3xl bg-surface-0 border border-border space-y-6 shadow-sm">
        <div className="space-y-2">
          <Badge variant="outline" className="px-3.5 py-1 border-accent/30 text-accent bg-accent/10 rounded-full text-xs font-semibold">
            <HeartHandshake className="w-3.5 h-3.5" /> Community First
          </Badge>
          <h2 className="text-3xl font-extrabold text-foreground">Open Source Philosophy</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            ArchLab is 100% free and open-source. We believe essential engineering knowledge should be transparently accessible to all developers regardless of location or financial backing.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="https://github.com/kishorpulagam92/archlab-flashcards"
            target="_blank"
            className="px-6 py-3 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-colors flex items-center gap-2 shadow-glow"
          >
            <span>Explore Repository on GitHub</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contribute"
            className="px-6 py-3 rounded-xl bg-surface-1 border border-border hover:border-accent/40 font-semibold text-sm text-foreground transition-colors"
          >
            Read Contribution Guidelines
          </Link>
        </div>
      </div>
    </Container>
  );
}
