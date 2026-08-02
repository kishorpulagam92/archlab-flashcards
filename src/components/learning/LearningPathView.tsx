'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Clock,
  GraduationCap,
  Layers,
  Sparkles,
  CheckCircle2,
  ArrowDown,
  ArrowRight,
  Target,
  Award,
  Zap,
} from 'lucide-react';
import { LearningPath } from '@/types/learningPath';
import { Breadcrumbs } from './Breadcrumbs';
import { LearningProgress } from './LearningProgress';
import { ContinueLearningButton } from './ContinueLearningButton';
import { ModuleCard } from './ModuleCard';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

export interface LearningPathViewProps {
  learningPath: LearningPath;
}

export function LearningPathView({ learningPath }: LearningPathViewProps) {
  const [completedLessons, setCompletedLessons] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const stored = localStorage.getItem('archlab_learning_progress');
      if (stored) {
        setCompletedLessons(JSON.parse(stored));
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  // Calculate total course completion
  let totalCompleted = 0;
  let nextLessonTarget = `/${learningPath.technologySlug}/${learningPath.modules[0]?.slug}/${learningPath.modules[0]?.lessons[0]?.slug}`;
  let foundNext = false;

  learningPath.modules.forEach((m) => {
    m.lessons.forEach((l) => {
      const key = `${learningPath.technologySlug}/${m.slug}/${l.slug}`;
      if (completedLessons[key]) {
        totalCompleted += 1;
      } else if (!foundNext) {
        nextLessonTarget = `/${learningPath.technologySlug}/${m.slug}/${l.slug}`;
        foundNext = true;
      }
    });
  });

  // Learning Outcomes requested by user
  const learningOutcomes = [
    { title: 'Build production SQL', description: 'Write safe, maintainable transactional & analytical DML and DDL schemas.' },
    { title: 'Optimize queries', description: 'Diagnose bottlenecks using EXPLAIN ANALYZE, B-Trees, and covering indexes.' },
    { title: 'Design data warehouses', description: 'Architect Kimball Star Schemas, Data Vault 2.0 hubs/satellites, and Medallion layers.' },
    { title: 'Prepare for interviews', description: 'Master 170+ tiered technical interview questions with architectural answers.' },
    { title: 'Understand execution plans', description: 'Think like a Cost-Based Optimizer and understand physical query evaluation.' },
    { title: 'Master analytical SQL', description: 'Compute complex metrics using window functions, frames, and gaps-and-islands.' },
  ];

  const stats = [
    { label: 'Lessons', value: `${learningPath.totalLessons}`, icon: BookOpen },
    { label: 'Modules', value: `${learningPath.totalModules}`, icon: Layers },
    { label: 'Hours of Content', value: '~23 Hours', icon: Clock },
    { label: 'Difficulty', value: 'Beginner → Advanced', icon: GraduationCap },
  ];

  return (
    <div className="space-y-12 animate-fade-in">
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: learningPath.technologyName }]} />

      {/* Hero Dashboard Header */}
      <div className="relative rounded-3xl border border-accent/25 bg-gradient-to-br from-surface-0 via-surface-1 to-surface-0 p-6 sm:p-10 md:p-12 overflow-hidden shadow-sm space-y-6">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/15 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 space-y-4 max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <Badge
              variant="outline"
              className="px-3.5 py-1 border-accent/30 text-accent bg-accent/10 rounded-full font-semibold text-xs gap-1.5"
            >
              <Zap className="w-3.5 h-3.5" />
              SQL Learning Path
            </Badge>
            <span className="text-xs text-faint font-medium">
              Official Certification Path
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-foreground tracking-tight leading-tight">
            Master SQL for Enterprise Data Engineering
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
            Structured learning paths, architecture blueprints, interview preparation, and practical enterprise examples — designed like a professional certification course.
          </p>

          {/* Action Row */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <ContinueLearningButton
              href={nextLessonTarget}
              label={totalCompleted > 0 ? 'Continue Learning' : 'Start Learning Path'}
              sublabel={`${totalCompleted} of ${learningPath.totalLessons} lessons finished`}
            />
          </div>
        </div>

        {/* 4 Statistics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-border/60 relative z-10">
          {stats.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="p-4 rounded-xl bg-surface-0/70 border border-border/70 flex flex-col items-center justify-center text-center"
            >
              <Icon className="w-4 h-4 text-accent mb-1" />
              <span className="text-xl sm:text-2xl font-extrabold text-foreground leading-none mb-1">
                {value}
              </span>
              <span className="text-xs text-faint">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Course Overall Progress Bar */}
      <LearningProgress
        completedCount={totalCompleted}
        totalCount={learningPath.totalLessons}
        label="SQL Path Completion Status"
      />

      {/* Learning Outcomes Section */}
      <div className="p-6 sm:p-8 rounded-3xl bg-surface-0 border border-border space-y-6 shadow-sm">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-accent uppercase tracking-wider block">
            Target Capabilities
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Learning Outcomes
          </h2>
          <p className="text-sm text-muted-foreground">
            After completing this path learners will:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {learningOutcomes.map((outcome, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-surface-1 border border-border/70 space-y-2 hover:border-accent/30 transition-colors"
            >
              <div className="flex items-center gap-2 font-bold text-sm text-foreground">
                <CheckCircle2 className="w-4 h-4 text-accent flex-none" />
                <span>{outcome.title}</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed pl-6">
                {outcome.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Journey Roadmap Visualization */}
      <div className="p-6 sm:p-8 rounded-3xl bg-surface-0 border border-border space-y-6 shadow-sm">
        <div className="space-y-1 text-center max-w-xl mx-auto">
          <span className="text-xs font-semibold text-accent uppercase tracking-wider block">
            Step-by-Step Curriculum Roadmap
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Learning Journey
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Every module builds naturally on the previous one, forming a continuous progression from execution fundamentals to real-time stream processing.
          </p>
        </div>

        {/* Visual Pipeline Flow */}
        <div className="space-y-3 max-w-3xl mx-auto pt-2">
          {learningPath.modules.map((m, index) => {
            let completedCount = 0;
            m.lessons.forEach((l) => {
              const key = `${learningPath.technologySlug}/${m.slug}/${l.slug}`;
              if (completedLessons[key]) completedCount += 1;
            });
            const isCompleted = completedCount === m.lessons.length;

            return (
              <div key={m.slug} className="flex flex-col items-center">
                <Link
                  href={`/${learningPath.technologySlug}/${m.slug}`}
                  className={cn(
                    'w-full p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 group',
                    isCompleted
                      ? 'bg-success/5 border-success/30 hover:border-success/60'
                      : 'bg-surface-1 border-border hover:border-accent/40'
                  )}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={cn(
                        'w-9 h-9 rounded-xl font-bold text-xs flex items-center justify-center flex-none border',
                        isCompleted
                          ? 'bg-success/20 border-success/30 text-success'
                          : 'bg-accent/10 border-accent/20 text-accent'
                      )}
                    >
                      {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : `M${m.number}`}
                    </span>
                    <div className="min-w-0">
                      <span className="text-[10px] text-faint uppercase tracking-wider font-mono block">
                        Module {m.number} · {m.difficulty}
                      </span>
                      <h4 className="text-sm font-bold text-foreground group-hover:text-accent transition-colors truncate">
                        {m.title}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 flex-none">
                    <span className="text-xs text-faint hidden sm:inline font-mono">
                      {m.estimatedTime}
                    </span>
                    <ArrowRight className="w-4 h-4 text-faint group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
                  </div>
                </Link>

                {/* Connector arrow between modules */}
                {index < learningPath.modules.length - 1 && (
                  <div className="my-1 flex items-center justify-center">
                    <ArrowDown className="w-4 h-4 text-accent/40 animate-pulse" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Large Module Cards Syllabus */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-1">
              Complete Syllabus
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              All {learningPath.totalModules} Learning Modules
            </h2>
          </div>
          <span className="text-xs text-faint hidden sm:inline">Progress naturally from Module 1 to 10</span>
        </div>

        {/* Large Module Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {learningPath.modules.map((module) => {
            let completedInModule = 0;
            module.lessons.forEach((l) => {
              const key = `${learningPath.technologySlug}/${module.slug}/${l.slug}`;
              if (completedLessons[key]) completedInModule += 1;
            });

            return (
              <ModuleCard
                key={module.slug}
                module={module}
                techSlug={learningPath.technologySlug}
                completedLessonsCount={completedInModule}
                isCompleted={completedInModule === module.lessons.length}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
