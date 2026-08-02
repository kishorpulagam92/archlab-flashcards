'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Clock,
  Star,
  Briefcase,
  Lock,
  ExternalLink,
  GraduationCap,
  Layers,
  Trophy,
  Target,
  CheckCircle2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { sqlCurriculum, curriculumMeta, type CurriculumModule, type CurriculumFlashcard, type CurriculumDifficulty } from '@/config/curriculum';

/* ─────────────────────────────────────────────
   Difficulty config
───────────────────────────────────────────── */
const difficultyConfig: Record<CurriculumDifficulty, { label: string; className: string; dot: string }> = {
  Beginner: {
    label: 'Beginner',
    className: 'bg-[oklch(0.72_0.19_155/0.15)] text-[oklch(0.72_0.19_155)] border-[oklch(0.72_0.19_155/0.30)]',
    dot: 'bg-[oklch(0.72_0.19_155)]',
  },
  Intermediate: {
    label: 'Intermediate',
    className: 'bg-[oklch(0.78_0.15_80/0.15)] text-[oklch(0.78_0.15_80)] border-[oklch(0.78_0.15_80/0.30)]',
    dot: 'bg-[oklch(0.78_0.15_80)]',
  },
  Advanced: {
    label: 'Advanced',
    className: 'bg-[oklch(0.68_0.20_25/0.15)] text-[oklch(0.68_0.20_25)] border-[oklch(0.68_0.20_25/0.30)]',
    dot: 'bg-[oklch(0.68_0.20_25)]',
  },
  Expert: {
    label: 'Expert',
    className: 'bg-[oklch(0.68_0.18_280/0.15)] text-[oklch(0.68_0.18_280)] border-[oklch(0.68_0.18_280/0.30)]',
    dot: 'bg-[oklch(0.68_0.18_280)]',
  },
};

function DifficultyPill({ difficulty }: { difficulty: CurriculumDifficulty }) {
  const cfg = difficultyConfig[difficulty];
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border', cfg.className)}>
      <span className={cn('w-1.5 h-1.5 rounded-full', cfg.dot)} />
      {cfg.label}
    </span>
  );
}

function StarRating({ value, max = 5, color = 'accent' }: { value: number; max?: number; color?: string }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            'w-3 h-3',
            i < value
              ? color === 'accent'
                ? 'fill-accent text-accent'
                : 'fill-[oklch(0.78_0.15_80)] text-[oklch(0.78_0.15_80)]'
              : 'fill-surface-3 text-surface-3'
          )}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Flashcard row inside an expanded module
───────────────────────────────────────────── */
function FlashcardRow({ card, index }: { card: CurriculumFlashcard; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="border border-border rounded-lg overflow-hidden transition-all"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      {/* Row header — always visible */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-start gap-4 p-4 hover:bg-surface-1 transition-colors text-left group"
        aria-expanded={open}
      >
        {/* Order badge */}
        <span className="flex-none w-8 h-8 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-xs font-bold text-accent mt-0.5">
          {card.learningOrder}
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-xs font-mono text-faint">{card.flashcardNumber}</span>
            <DifficultyPill difficulty={card.difficulty} />
            <span className="flex items-center gap-1 text-xs text-faint">
              <Clock className="w-3 h-3" />
              {card.estimatedReadingTime}
            </span>
          </div>
          <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors leading-snug">
            {card.improvedTitle}
          </p>
        </div>

        <ChevronDown
          className={cn('flex-none w-4 h-4 text-faint transition-transform duration-200 mt-1', open && 'rotate-180')}
        />
      </button>

      {/* Expanded detail */}
      {open && (
        <div className="px-4 pb-4 pt-0 border-t border-border bg-surface-0 space-y-4 animate-slide-down">
          {/* Learning goal */}
          <div className="pt-4">
            <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Target className="w-3 h-3" /> Learning Goal
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">{card.learningGoal}</p>
          </div>

          {/* Metrics row */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-surface-1 rounded-lg p-3">
              <p className="text-xs text-faint mb-1.5 flex items-center gap-1">
                <Briefcase className="w-3 h-3" /> Enterprise Importance
              </p>
              <StarRating value={card.enterpriseImportance} color="accent" />
            </div>
            <div className="bg-surface-1 rounded-lg p-3">
              <p className="text-xs text-faint mb-1.5 flex items-center gap-1">
                <GraduationCap className="w-3 h-3" /> Interview Importance
              </p>
              <StarRating value={card.interviewImportance} color="warning" />
            </div>
          </div>

          {/* Prerequisites */}
          {card.prerequisiteFlashcards.length > 0 && (
            <div>
              <p className="text-xs text-faint mb-1.5 flex items-center gap-1">
                <Lock className="w-3 h-3" /> Prerequisites
              </p>
              <div className="flex flex-wrap gap-1.5">
                {card.prerequisiteFlashcards.map((p) => (
                  <span key={p} className="px-2 py-0.5 rounded-full text-xs bg-surface-2 text-faint font-mono border border-border">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Link to flashcard */}
          <Link
            href={`/categories/sql/${card.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover transition-colors"
          >
            Open Flashcard <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Module card
───────────────────────────────────────────── */
function ModuleCard({ module, index }: { module: CurriculumModule; index: number }) {
  const [open, setOpen] = useState(false);

  const moduleColors = [
    'from-[oklch(0.65_0.18_260/0.20)] to-transparent border-[oklch(0.65_0.18_260/0.30)]', // blue
    'from-[oklch(0.72_0.19_155/0.20)] to-transparent border-[oklch(0.72_0.19_155/0.30)]', // green
    'from-[oklch(0.70_0.16_200/0.20)] to-transparent border-[oklch(0.70_0.16_200/0.30)]', // teal
    'from-[oklch(0.78_0.15_80/0.20)] to-transparent border-[oklch(0.78_0.15_80/0.30)]',  // amber
    'from-[oklch(0.68_0.18_280/0.20)] to-transparent border-[oklch(0.68_0.18_280/0.30)]', // purple
    'from-[oklch(0.68_0.20_25/0.20)] to-transparent border-[oklch(0.68_0.20_25/0.30)]',  // orange
    'from-[oklch(0.60_0.15_310/0.20)] to-transparent border-[oklch(0.60_0.15_310/0.30)]', // pink
    'from-[oklch(0.72_0.19_155/0.15)] to-transparent border-[oklch(0.72_0.19_155/0.25)]', // green2
    'from-[oklch(0.65_0.18_260/0.15)] to-transparent border-[oklch(0.65_0.18_260/0.25)]', // blue2
    'from-[oklch(0.68_0.18_280/0.15)] to-transparent border-[oklch(0.68_0.18_280/0.25)]', // purple2
  ];

  const colorClass = moduleColors[index % moduleColors.length];

  return (
    <div
      className={cn(
        'rounded-xl border bg-gradient-to-br overflow-hidden transition-all duration-200',
        colorClass,
        open && 'shadow-md'
      )}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Module header */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full p-5 md:p-6 text-left hover:bg-surface-0/30 transition-colors group"
        aria-expanded={open}
      >
        <div className="flex items-start gap-4">
          {/* Module number */}
          <div className="flex-none w-10 h-10 rounded-xl bg-surface-0/60 border border-border flex items-center justify-center font-bold text-sm text-accent">
            {module.number}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs text-faint font-medium">
                {module.flashcards.length} flashcards · {module.estimatedTime}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-surface-1/60 border border-border text-faint">
                {module.difficulty}
              </span>
            </div>

            <h3 className="text-base md:text-lg font-semibold text-foreground group-hover:text-accent transition-colors leading-snug mb-2">
              {module.title}
            </h3>

            <p className={cn('text-sm text-muted-foreground leading-relaxed', !open && 'line-clamp-2')}>
              {module.description}
            </p>
          </div>

          {open ? (
            <ChevronDown className="flex-none w-5 h-5 text-faint mt-1 transition-transform" />
          ) : (
            <ChevronRight className="flex-none w-5 h-5 text-faint mt-1 transition-transform" />
          )}
        </div>

        {/* Skills row */}
        {!open && (
          <div className="mt-4 flex flex-wrap gap-1.5 pl-14">
            {module.skillsGained.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="text-xs px-2 py-0.5 rounded-full bg-surface-0/60 border border-border text-faint"
              >
                {skill}
              </span>
            ))}
            {module.skillsGained.length > 4 && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-surface-0/60 border border-border text-faint">
                +{module.skillsGained.length - 4} more
              </span>
            )}
          </div>
        )}
      </button>

      {/* Expanded module content */}
      {open && (
        <div className="px-5 md:px-6 pb-6 pt-0 border-t border-border/50 space-y-6 animate-fade-in">
          {/* Learning objective */}
          <div className="pt-5 p-4 bg-surface-0/50 rounded-xl border border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5" /> Module Objective
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">{module.learningObjective}</p>
            </div>
            <Link
              href={`/curriculum/modules/${module.number}`}
              className="flex-none inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-accent text-white font-medium text-xs hover:bg-accent-hover transition-colors shadow-sm self-start sm:self-center"
            >
              <span>Module Page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Skills */}
          <div>
            <p className="text-xs font-semibold text-faint uppercase tracking-wider mb-2">Skills Gained</p>
            <div className="flex flex-wrap gap-1.5">
              {module.skillsGained.map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Prerequisites */}
          {module.prerequisiteModules.length > 0 && (
            <div className="flex items-center gap-2 text-xs text-faint">
              <Lock className="w-3.5 h-3.5" />
              <span>Requires: </span>
              {module.prerequisiteModules.map((n) => (
                <span key={n} className="px-2 py-0.5 rounded-full bg-surface-2 border border-border font-medium">
                  Module {n}
                </span>
              ))}
            </div>
          )}

          {/* Flashcards */}
          <div>
            <p className="text-xs font-semibold text-faint uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              {module.flashcards.length} Flashcards in this Module
            </p>
            <div className="space-y-2">
              {module.flashcards.map((card, i) => (
                <FlashcardRow key={card.flashcardNumber} card={card} index={i} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Stats bar
───────────────────────────────────────────── */
function CurriculumStats() {
  const stats = [
    { icon: Layers, label: 'Modules', value: curriculumMeta.totalModules.toString() },
    { icon: BookOpen, label: 'Flashcards', value: curriculumMeta.totalFlashcards.toString() },
    { icon: Clock, label: 'Total Time', value: curriculumMeta.totalHours },
    { icon: Trophy, label: 'Schedule', value: curriculumMeta.schedule },
    { icon: GraduationCap, label: 'Level', value: curriculumMeta.level },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
      {stats.map(({ icon: Icon, label, value }) => (
        <div
          key={label}
          className="flex flex-col items-center justify-center gap-1.5 p-4 rounded-xl bg-surface-0 border border-border text-center"
        >
          <Icon className="w-4 h-4 text-accent" />
          <span className="text-lg font-bold text-foreground leading-none">{value}</span>
          <span className="text-xs text-faint">{label}</span>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Week schedule
───────────────────────────────────────────── */
const weekSchedule = [
  { week: 1, label: 'SQL Foundations', modules: [1, 2], outcome: 'Explain SQL processing order, design solid schemas, write safe transactional DML.' },
  { week: 2, label: 'Data Assembly & Aggregation', modules: [3, 4], outcome: 'Correctly join any combination of tables and produce multi-dimensional aggregations.' },
  { week: 3, label: 'Query Engineering & Analytical SQL', modules: [5, 6], outcome: 'Design modular CTE pipelines and use the full window function toolkit.' },
  { week: 4, label: 'Performance & Warehouse Design', modules: [7, 8], outcome: 'Read EXPLAIN plans, design composite indexes, and architect production warehouses.' },
  { week: 5, label: 'Production Engineering & Real-Time', modules: [9, 10], outcome: 'Design, secure, and operate production pipelines including CDC architectures.' },
];

function LearningSchedule() {
  const paceOptions = [
    { pace: '30 min / day', duration: '~19 weeks', detail: '~93 daily study sessions', target: 'Casual / Consistent Daily Habit' },
    { pace: '1 hour / day', duration: '~8 weeks', detail: '~46 daily study sessions', target: 'Professional Bootcamp Pace (Recommended)' },
    { pace: '2 hours / day', duration: '~4 weeks', detail: '~23 daily study sessions', target: 'Intensive Career / Interview Transition' },
  ];

  return (
    <div className="space-y-6">
      {/* Pacing Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {paceOptions.map(({ pace, duration, detail, target }) => (
          <div key={pace} className="p-4 rounded-xl bg-surface-0 border border-border flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold text-accent uppercase tracking-wider">{pace}</span>
              <p className="text-2xl font-bold text-foreground mt-1 mb-0.5">{duration}</p>
              <p className="text-xs text-muted-foreground">{detail}</p>
            </div>
            <div className="mt-3 pt-3 border-t border-border/50">
              <span className="text-xs text-faint">{target}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-2">
        <p className="text-xs font-semibold text-faint uppercase tracking-wider mb-3">5-Week Module Breakdown (1 hr/day pace)</p>
        <div className="space-y-3">
          {weekSchedule.map(({ week, label, modules, outcome }) => (
            <div key={week} className="flex gap-4 p-4 rounded-xl bg-surface-0 border border-border hover:border-accent/30 transition-colors">
              <div className="flex-none flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-sm font-bold text-accent">
                  W{week}
                </div>
                {week < 5 && <div className="w-px flex-1 bg-border min-h-4" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-foreground">{label}</span>
                  <div className="flex gap-1">
                    {modules.map((m) => (
                      <span key={m} className="text-xs px-2 py-0.5 rounded-full bg-surface-2 border border-border text-faint font-medium">
                        M{m}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{outcome}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Capstone checklist
───────────────────────────────────────────── */
const capstoneItems = [
  "Explain SQL's 8-step logical processing order",
  'Design production schemas with correct data types and constraints',
  'Write every join type: INNER, LEFT, semi, anti, range',
  'Build multi-dimensional aggregations with ROLLUP, CUBE, and conditional pivots',
  'Design modular CTE pipelines and traverse hierarchies with recursive CTEs',
  'Use the complete window function toolkit: ranking, LAG/LEAD, frames, gaps-and-islands',
  'Read EXPLAIN ANALYZE trees and diagnose bottlenecks empirically',
  'Design composite, partial, and covering indexes for high-frequency query patterns',
  'Design Star Schema, Data Vault, and Medallion-layered warehouse architectures',
  'Implement SCD Type 2 with MERGE/UPSERT in an idempotent pipeline',
  'Enforce Row-Level Security and column masking for GDPR/HIPAA compliance',
  'Design a CDC pipeline from OLTP Write-Ahead Logs to a Bronze lakehouse',
];

/* ─────────────────────────────────────────────
   Main exported component
───────────────────────────────────────────── */
export function CurriculumView() {
  const [activeTab, setActiveTab] = useState<'modules' | 'schedule' | 'capstone'>('modules');
  const [expandAll, setExpandAll] = useState(false);

  return (
    <div className="animate-fade-in">
      {/* Stats */}
      <CurriculumStats />

      {/* Tab bar */}
      <div className="flex items-center gap-1 p-1 bg-surface-0 border border-border rounded-xl mb-8 w-fit">
        {(['modules', 'schedule', 'capstone'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all',
              activeTab === tab
                ? 'bg-accent text-white shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-surface-1'
            )}
          >
            {tab === 'modules' ? 'Learning Modules' : tab === 'schedule' ? '5-Week Schedule' : 'Capstone Skills'}
          </button>
        ))}
      </div>

      {/* Modules tab */}
      {activeTab === 'modules' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-muted-foreground">
              {sqlCurriculum.length} modules · Click to expand and explore flashcards
            </p>
            <button
              onClick={() => setExpandAll((v) => !v)}
              className="text-xs text-accent hover:text-accent-hover transition-colors font-medium"
            >
              {expandAll ? 'Collapse all' : 'Expand all'}
            </button>
          </div>
          <div className="space-y-3">
            {sqlCurriculum.map((module, i) => (
              <ModuleCardControlled key={module.number} module={module} index={i} forceOpen={expandAll} />
            ))}
          </div>
        </div>
      )}

      {/* Schedule tab */}
      {activeTab === 'schedule' && (
        <div>
          <p className="text-sm text-muted-foreground mb-6">
            Recommended pace: <strong className="text-foreground">2 modules per week</strong> · Full completion in 5 weeks.
            Flashcards are designed to be reviewed in order within each module.
          </p>
          <LearningSchedule />
        </div>
      )}

      {/* Capstone tab */}
      {activeTab === 'capstone' && (
        <div>
          <p className="text-sm text-muted-foreground mb-6">
            After completing all 10 modules, you should be able to demonstrate every skill below confidently in a
            production environment or senior data engineering interview.
          </p>
          <div className="space-y-2">
            {capstoneItems.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-xl bg-surface-0 border border-border hover:border-accent/20 transition-colors"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <CheckCircle2 className="w-4 h-4 text-accent flex-none mt-0.5" />
                <span className="text-sm text-muted-foreground leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Controlled module card (responds to expand-all)
───────────────────────────────────────────── */
function ModuleCardControlled({
  module,
  index,
  forceOpen,
}: {
  module: CurriculumModule;
  index: number;
  forceOpen: boolean;
}) {
  const [localOpen, setLocalOpen] = useState(false);
  const open = forceOpen || localOpen;

  const moduleColors = [
    'from-[oklch(0.65_0.18_260/0.12)] to-transparent border-[oklch(0.65_0.18_260/0.25)]',
    'from-[oklch(0.72_0.19_155/0.12)] to-transparent border-[oklch(0.72_0.19_155/0.25)]',
    'from-[oklch(0.70_0.16_200/0.12)] to-transparent border-[oklch(0.70_0.16_200/0.25)]',
    'from-[oklch(0.78_0.15_80/0.12)] to-transparent border-[oklch(0.78_0.15_80/0.25)]',
    'from-[oklch(0.68_0.18_280/0.12)] to-transparent border-[oklch(0.68_0.18_280/0.25)]',
    'from-[oklch(0.68_0.20_25/0.12)] to-transparent border-[oklch(0.68_0.20_25/0.25)]',
    'from-[oklch(0.60_0.15_310/0.12)] to-transparent border-[oklch(0.60_0.15_310/0.25)]',
    'from-[oklch(0.72_0.19_155/0.10)] to-transparent border-[oklch(0.72_0.19_155/0.20)]',
    'from-[oklch(0.65_0.18_260/0.10)] to-transparent border-[oklch(0.65_0.18_260/0.20)]',
    'from-[oklch(0.68_0.18_280/0.10)] to-transparent border-[oklch(0.68_0.18_280/0.20)]',
  ];
  const colorClass = moduleColors[index % moduleColors.length];

  return (
    <div
      className={cn('rounded-xl border bg-gradient-to-br overflow-hidden transition-all duration-200', colorClass, open && 'shadow-md')}
    >
      <button
        onClick={() => setLocalOpen((o) => !o)}
        className="w-full p-5 md:p-6 text-left hover:bg-surface-0/30 transition-colors group"
        aria-expanded={open}
      >
        <div className="flex items-start gap-4">
          <div className="flex-none w-10 h-10 rounded-xl bg-surface-0/60 border border-border flex items-center justify-center font-bold text-sm text-accent">
            {module.number}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs text-faint font-medium">
                {module.flashcards.length} flashcards · {module.estimatedTime}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-surface-1/60 border border-border text-faint">
                {module.difficulty}
              </span>
            </div>
            <h3 className="text-base md:text-lg font-semibold text-foreground group-hover:text-accent transition-colors leading-snug mb-2">
              {module.title}
            </h3>
            <p className={cn('text-sm text-muted-foreground leading-relaxed', !open && 'line-clamp-2')}>
              {module.description}
            </p>
          </div>
          {open ? (
            <ChevronDown className="flex-none w-5 h-5 text-faint mt-1 transition-transform" />
          ) : (
            <ChevronRight className="flex-none w-5 h-5 text-faint mt-1 transition-transform" />
          )}
        </div>
        {!open && (
          <div className="mt-4 flex flex-wrap gap-1.5 pl-14">
            {module.skillsGained.slice(0, 4).map((skill) => (
              <span key={skill} className="text-xs px-2 py-0.5 rounded-full bg-surface-0/60 border border-border text-faint">
                {skill}
              </span>
            ))}
            {module.skillsGained.length > 4 && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-surface-0/60 border border-border text-faint">
                +{module.skillsGained.length - 4} more
              </span>
            )}
          </div>
        )}
      </button>

      {open && (
        <div className="px-5 md:px-6 pb-6 pt-0 border-t border-border/50 space-y-6 animate-fade-in">
          <div className="pt-5 p-4 bg-surface-0/50 rounded-xl border border-border/50">
            <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5" /> Module Objective
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">{module.learningObjective}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-faint uppercase tracking-wider mb-2">Skills Gained</p>
            <div className="flex flex-wrap gap-1.5">
              {module.skillsGained.map((skill) => (
                <span key={skill} className="text-xs px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          {module.prerequisiteModules.length > 0 && (
            <div className="flex items-center gap-2 text-xs text-faint">
              <Lock className="w-3.5 h-3.5" />
              <span>Requires: </span>
              {module.prerequisiteModules.map((n) => (
                <span key={n} className="px-2 py-0.5 rounded-full bg-surface-2 border border-border font-medium">
                  Module {n}
                </span>
              ))}
            </div>
          )}
          <div>
            <p className="text-xs font-semibold text-faint uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              {module.flashcards.length} Flashcards in this Module
            </p>
            <div className="space-y-2">
              {module.flashcards.map((card, i) => (
                <FlashcardRow key={card.flashcardNumber} card={card} index={i} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
