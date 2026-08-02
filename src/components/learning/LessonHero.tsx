import {
  Clock,
  GraduationCap,
  Sparkles,
  Target,
  CheckCircle2,
  Briefcase,
  Award,
  Calendar,
  ShieldAlert,
} from 'lucide-react';
import { LearningModule, LearningLesson } from '@/types/learningPath';
import { Flashcard } from '@/types';
import { cn } from '@/lib/utils';

export interface LessonHeroProps {
  module: LearningModule;
  lesson: LearningLesson;
  cardData: Flashcard;
  className?: string;
}

export function LessonHero({ module, lesson, cardData, className }: LessonHeroProps) {
  // Generate learning outcome bullets dynamically from lesson context
  const outcomes = [
    `Master the core mechanics of ${lesson.title.replace(/^.*: /, '')}.`,
    `Apply ${lesson.title.replace(/^.*: /, '')} syntax to real-world business queries.`,
    'Identify and avoid common production anti-patterns and performance bugs.',
    'Optimize query execution and memory allocations.',
    'Confidently answer beginner, intermediate, and senior technical interview questions.',
  ];

  // Prerequisites for "Before You Start"
  const prerequisites = lesson.prerequisites.length > 0
    ? lesson.prerequisites
    : ['SQL Execution Basics', 'Table Schemas', 'Filter Clauses'];

  return (
    <div className={cn('space-y-6', className)}>
      {/* Main Lesson Hero Card */}
      <div className="relative rounded-3xl border border-accent/25 bg-gradient-to-br from-surface-0 via-surface-1 to-surface-0 p-6 sm:p-8 md:p-10 overflow-hidden shadow-sm space-y-6">
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 space-y-4">
          {/* Metadata Badges Row */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
            <span className="px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent font-bold flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" />
              Module {module.number}
            </span>

            <span className="px-3 py-1 rounded-full bg-surface-2 border border-border text-foreground font-semibold">
              Lesson {lesson.lessonNumber}
            </span>

            {/* Reading Time */}
            <span className="text-faint flex items-center gap-1 font-mono">
              <Clock className="w-3.5 h-3.5 text-accent" /> {lesson.learningTime}
            </span>

            {/* Difficulty Badge */}
            <span className="px-2.5 py-0.5 rounded-full font-medium bg-surface-1 border border-border text-faint">
              {lesson.difficulty}
            </span>

            {/* Last Updated Date */}
            <span className="text-faint flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> August 2026
            </span>

            {/* Interview Relevance Badge */}
            {lesson.interviewFrequency >= 4 && (
              <span className="px-3 py-0.5 rounded-full font-semibold bg-warning/15 border border-warning/30 text-warning flex items-center gap-1">
                <Briefcase className="w-3 h-3" /> Interview Critical ({lesson.interviewFrequency}/5)
              </span>
            )}

            {/* Enterprise Relevance Badge */}
            <span className="px-3 py-0.5 rounded-full font-semibold bg-success/15 border border-success/30 text-success flex items-center gap-1">
              <ShieldAlert className="w-3 h-3" /> Enterprise Production
            </span>
          </div>

          {/* Lesson Title */}
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
            {lesson.title}
          </h1>

          {/* Brief Description */}
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
            {lesson.briefDescription}
          </p>

          {/* Skills Badges */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs text-faint font-medium">Skills Covered:</span>
            {module.skillsGained.slice(0, 5).map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-medium text-xs"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Learning Outcomes Section */}
        <div className="p-5 sm:p-6 rounded-2xl bg-surface-0/70 border border-border/80 space-y-3">
          <div className="flex items-center gap-2 text-accent font-semibold text-xs uppercase tracking-wider">
            <Target className="w-4 h-4" /> Learning Outcomes
          </div>
          <h4 className="text-sm font-bold text-foreground">By the end of this lesson you will be able to:</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            {outcomes.map((outcome, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-muted-foreground leading-relaxed">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent flex-none mt-0.5" />
                <span>{outcome}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Before You Start Card */}
      <div className="p-5 sm:p-6 rounded-2xl bg-surface-0 border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-wider">
            <Sparkles className="w-4 h-4" /> Before You Start
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-faint font-medium">Prerequisites:</span>
            {prerequisites.map((req) => (
              <span
                key={req}
                className="px-2.5 py-0.5 rounded-full bg-success/15 border border-success/30 text-foreground font-medium flex items-center gap-1 text-xs"
              >
                <CheckCircle2 className="w-3 h-3 text-success" />
                {req}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-center flex-none">
          <div className="text-right hidden sm:block">
            <span className="text-[11px] text-faint block leading-none">Estimated Difficulty</span>
            <span className="text-xs font-bold text-foreground">{lesson.difficulty}</span>
          </div>
          <span className="px-3 py-1 rounded-xl bg-surface-2 border border-border font-mono text-xs font-semibold text-accent">
            {lesson.learningTime}
          </span>
        </div>
      </div>
    </div>
  );
}
