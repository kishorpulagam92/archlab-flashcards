'use client';

import { useEffect, useState } from 'react';
import { BookOpen, Clock, GraduationCap, Layers, Sparkles, Trophy } from 'lucide-react';
import { LearningPath } from '@/types/learningPath';
import { Breadcrumbs } from './Breadcrumbs';
import { LearningProgress } from './LearningProgress';
import { ContinueLearningButton } from './ContinueLearningButton';
import { ModuleCard } from './ModuleCard';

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

  return (
    <div className="space-y-12 animate-fade-in">
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: learningPath.technologyName }]} />

      {/* Hero Header */}
      <div className="relative rounded-3xl border border-accent/20 bg-gradient-to-br from-surface-0 via-surface-1 to-surface-0 p-6 sm:p-10 md:p-12 overflow-hidden shadow-sm space-y-6">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/15 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 space-y-4 max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-semibold text-xs flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Official Learning Path
            </span>
            <span className="text-xs text-faint flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {learningPath.totalHours}
            </span>
            <span className="text-xs text-faint flex items-center gap-1">
              <Layers className="w-3.5 h-3.5" /> {learningPath.totalModules} Modules · {learningPath.totalLessons} Lessons
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-foreground tracking-tight leading-tight">
            {learningPath.technologyName}
          </h1>

          <p className="text-xl sm:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent/70 font-bold">
            {learningPath.subtitle}
          </p>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {learningPath.description}
          </p>

          {/* Action Row */}
          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <ContinueLearningButton
              href={nextLessonTarget}
              label={totalCompleted > 0 ? 'Resume Learning' : 'Start Learning Path'}
              sublabel={`${totalCompleted} of ${learningPath.totalLessons} lessons finished`}
            />
          </div>
        </div>
      </div>

      {/* Progress & Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <LearningProgress
          completedCount={totalCompleted}
          totalCount={learningPath.totalLessons}
          className="md:col-span-2"
        />

        <div className="p-4 rounded-xl bg-surface-0 border border-border flex flex-col justify-between text-xs space-y-2">
          <div className="flex items-center gap-1.5 text-foreground font-semibold">
            <GraduationCap className="w-4 h-4 text-accent" />
            <span>Target Mastery Level</span>
          </div>
          <p className="text-sm font-bold text-accent">{learningPath.level}</p>
          <span className="text-faint text-[11px]">Recommended pace: {learningPath.schedule}</span>
        </div>
      </div>

      {/* Modules Syllabus List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-1">
              Course Syllabus
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              All {learningPath.totalModules} Learning Modules
            </h2>
          </div>
          <span className="text-xs text-faint hidden sm:inline">Progress naturally from Module 1 to 10</span>
        </div>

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
