import { Metadata } from 'next';
import Link from 'next/link';
import {
  GitPullRequest,
  GitBranch,
  GitFork,
  CheckCircle2,
  FileCheck,
  FileCode2,
  PenTool,
  Network,
  Terminal,
  ShieldCheck,
  ArrowRight,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Contribute to ArchLab | Open Source Authoring & Review Guidelines',
  description: 'Learn how to contribute to ArchLab. Step-by-step contribution workflow, writing standards, diagram guidelines, SQL formatting, and quality checklists.',
};

export default function ContributePage() {
  const workflowSteps = [
    {
      step: '1. Fork Repository',
      icon: GitFork,
      title: 'Fork on GitHub',
      description: 'Create a personal fork of kishorpulagam92/archlab-flashcards repository on GitHub.',
    },
    {
      step: '2. Create Branch',
      icon: GitBranch,
      title: 'Branch & Setup',
      description: 'Checkout a clean feature branch: git checkout -b feat/sql-window-functions-deepdive',
    },
    {
      step: '3. Improve Content',
      icon: PenTool,
      title: 'Author or Edit',
      description: 'Add or modify MDX lesson files in src/content/flashcards/[tech]/ following our schema.',
    },
    {
      step: '4. Submit PR',
      icon: GitPullRequest,
      title: 'Submit Pull Request',
      description: 'Open a descriptive PR explaining your architectural additions or bug fixes.',
    },
    {
      step: '5. Editorial Review',
      icon: ShieldCheck,
      title: 'Review & Publish',
      description: 'Peer review and automated CI checks run. Upon approval, your work is published globally.',
    },
  ];

  const standards = [
    {
      category: 'Writing Standards',
      icon: BookOpen,
      rules: [
        'Adopt an objective, senior engineer-to-engineer tone. Avoid fluff, hype, or superficial summaries.',
        'Define concepts precisely. State the problem statement before introducing syntax.',
        'Focus heavily on production trade-offs, lock contention, memory limits, and performance risks.',
        'Provide tiered technical interview questions (Beginner, Intermediate, Senior) with complete architectural answers.',
      ],
    },
    {
      category: 'Diagram Standards (Mermaid)',
      icon: Network,
      rules: [
        'All visual blueprints must use valid Mermaid.js flowchart syntax (graph TD).',
        'Follow the standard execution pipeline: Input → Parser → Cost-Based Optimizer → Plan → Operators → Output.',
        'Apply consistent CSS class styling for input nodes, engine operators, physical plans, and buffer pool outputs.',
        'Always include a short 2-3 sentence educational explanation below the diagram.',
      ],
    },
    {
      category: 'SQL Formatting Standards',
      icon: Terminal,
      rules: [
        'Use UPPERCASE for all standard SQL keywords (SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY).',
        'Use 2-space or 4-space indentation with line breaks for each major clause.',
        'Always write SARGable predicates (avoid wrapping indexed columns in functions like WHERE UPPER(email) = ...).',
        'Provide explicit line-by-line query explanations directly below production code blocks.',
      ],
    },
  ];

  const qualityChecklist = [
    'YAML frontmatter includes title, category, subcategory, difficulty, readingTime, and tags.',
    'Problem statement explains a real business problem before introducing syntax.',
    'Architecture diagram uses valid Mermaid.js graph syntax with execution flow steps.',
    'Production SQL snippet is syntax-highlighted with line numbers and line explanations.',
    'Includes performance considerations (RAM allocation, index SARGability, spilling).',
    'Includes best practices, common mistakes, and senior engineering notes.',
    'Contains 3-tiered interview questions (Beginner, Intermediate, Senior) with full answers.',
    'Local typecheck (npx tsc --noEmit) and build (npm run build) pass cleanly with 0 errors.',
  ];

  return (
    <Container className="py-12 md:py-16 space-y-16 animate-fade-in max-w-4xl">
      {/* Header */}
      <div className="space-y-4 text-center">
        <Badge
          variant="outline"
          className="px-4 py-1.5 border-accent/30 text-accent bg-accent/10 rounded-full font-semibold text-xs gap-2 mx-auto inline-flex"
        >
          <Sparkles className="w-4 h-4" /> Open Source Authoring Guide
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          Contribute to ArchLab
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Help build the world&apos;s premier open-source architectural learning platform for Data Engineers, Analytics Engineers, and AI Architects.
        </p>
      </div>

      {/* Contribution Workflow */}
      <div className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-accent uppercase tracking-wider block">
            Step-by-Step Guide
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Contribution Workflow
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {workflowSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <Card key={idx} className="p-6 bg-surface-0 border-border space-y-3 shadow-sm hover:border-accent/40 transition-all">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-accent px-2 py-0.5 rounded bg-accent/10">
                    Step {idx + 1}
                  </span>
                </div>
                <h3 className="font-bold text-base text-foreground">{step.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Publishing & Authoring Standards */}
      <div className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-accent uppercase tracking-wider block">
            Editorial Guidelines
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Publishing Standards
          </h2>
        </div>

        <div className="space-y-6">
          {standards.map((std, idx) => {
            const Icon = std.icon;
            return (
              <Card key={idx} className="p-6 sm:p-8 bg-surface-0 border-border space-y-4 shadow-sm">
                <div className="flex items-center gap-3 font-bold text-lg text-foreground border-b border-border/60 pb-3">
                  <Icon className="w-5 h-5 text-accent" />
                  <span>{std.category}</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  {std.rules.map((rule, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2.5 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-accent flex-none mt-0.5" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Quality & Architecture Checklist */}
      <Card className="p-6 sm:p-8 bg-surface-1 border-border space-y-6 shadow-sm">
        <div className="space-y-2 border-b border-border/60 pb-4">
          <div className="flex items-center gap-2 text-accent font-bold text-lg">
            <FileCheck className="w-5 h-5" />
            <span>Quality &amp; Architecture PR Checklist</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Before submitting your Pull Request, verify that your contribution satisfies every item:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-muted-foreground">
          {qualityChecklist.map((check, idx) => (
            <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-surface-0 border border-border/60">
              <span className="w-4 h-4 rounded-full bg-accent/15 text-accent font-bold text-[10px] flex items-center justify-center flex-none mt-0.5">
                ✓
              </span>
              <span className="leading-snug text-foreground">{check}</span>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-foreground block">Ready to Submit?</span>
            <span className="text-xs text-muted-foreground">Fork the repository and open a Pull Request on GitHub.</span>
          </div>
          <Link
            href="https://github.com/kishorpulagam92/archlab-flashcards"
            target="_blank"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-accent text-white font-semibold text-xs sm:text-sm hover:bg-accent-hover transition-colors flex items-center justify-center gap-2 shadow-glow flex-none"
          >
            <span>Open GitHub Repository</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Card>
    </Container>
  );
}
