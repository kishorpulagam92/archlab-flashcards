'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Menu,
  X,
  Trophy,
  Award,
} from 'lucide-react';
import { LearningPath, LearningModule } from '@/types/learningPath';
import { cn } from '@/lib/utils';

export interface ProgressSidebarProps {
  learningPath: LearningPath;
  currentModuleSlug: string;
  currentLessonSlug?: string;
  completedLessons?: Record<string, boolean>; // key: `${tech}/${moduleSlug}/${lessonSlug}`
}

export function ProgressSidebar({
  learningPath,
  currentModuleSlug,
  currentLessonSlug,
  completedLessons = {},
}: ProgressSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    [currentModuleSlug]: true,
  });

  const toggleModule = (slug: string) => {
    setExpandedModules((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const isLessonCompleted = (moduleSlug: string, lessonSlug: string) => {
    const key = `${learningPath.technologySlug}/${moduleSlug}/${lessonSlug}`;
    return !!completedLessons[key];
  };

  // Calculate total course completion
  let totalCompleted = 0;
  learningPath.modules.forEach((m) => {
    m.lessons.forEach((l) => {
      if (isLessonCompleted(m.slug, l.slug)) {
        totalCompleted += 1;
      }
    });
  });

  const percentage = Math.round((totalCompleted / learningPath.totalLessons) * 100);

  const sidebarContent = (
    <div className="space-y-6">
      {/* Course Title & Progress Bar */}
      <div className="p-4 rounded-xl bg-surface-1 border border-border space-y-3">
        <div>
          <span className="text-[10px] uppercase tracking-wider font-semibold text-accent block">
            {learningPath.technologyName}
          </span>
          <h4 className="text-sm font-bold text-foreground line-clamp-1">{learningPath.subtitle}</h4>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-faint">
            <span className="flex items-center gap-1">
              <Trophy className="w-3 h-3 text-accent" /> Progress
            </span>
            <span className="font-mono text-accent font-bold">{percentage}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-surface-2 overflow-hidden">
            <div className="h-full bg-accent rounded-full transition-all duration-300" style={{ width: `${percentage}%` }} />
          </div>
          <p className="text-[11px] text-faint">
            {totalCompleted} of {learningPath.totalLessons} lessons finished
          </p>
        </div>
      </div>

      {/* Modules & Lessons Tree */}
      <div className="space-y-2">
        {learningPath.modules.map((module) => {
          const isCurrentModule = module.slug === currentModuleSlug;
          const isExpanded = expandedModules[module.slug] ?? isCurrentModule;

          let moduleCompletedCount = 0;
          module.lessons.forEach((l) => {
            if (isLessonCompleted(module.slug, l.slug)) moduleCompletedCount += 1;
          });
          const moduleFullyCompleted = moduleCompletedCount === module.lessons.length;

          return (
            <div key={module.slug} className="rounded-xl border border-border/60 bg-surface-0 overflow-hidden text-xs">
              {/* Module Header Toggle */}
              <button
                onClick={() => toggleModule(module.slug)}
                className={cn(
                  'w-full p-3 flex items-center justify-between gap-2 text-left font-medium transition-colors',
                  isCurrentModule ? 'bg-accent/10 text-accent font-semibold' : 'hover:bg-surface-1 text-foreground'
                )}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={cn(
                      'w-5 h-5 rounded-md text-[10px] font-bold flex items-center justify-center flex-none border',
                      moduleFullyCompleted
                        ? 'bg-success/20 border-success/30 text-success'
                        : isCurrentModule
                        ? 'bg-accent border-accent text-white'
                        : 'bg-surface-2 border-border text-faint'
                    )}
                  >
                    {moduleFullyCompleted ? <CheckCircle2 className="w-3 h-3" /> : module.number}
                  </span>
                  <span className="truncate">Module {module.number}: {module.title}</span>
                </div>

                <div className="flex items-center gap-1.5 flex-none">
                  <span className="text-[10px] text-faint">
                    {moduleCompletedCount}/{module.lessons.length}
                  </span>
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-faint" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-faint" />
                  )}
                </div>
              </button>

              {/* Module Summary Link */}
              {isExpanded && (
                <div className="py-1 border-t border-border/40 space-y-0.5 bg-surface-0/50">
                  <Link
                    href={`/${learningPath.technologySlug}/${module.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 px-3 py-1.5 text-faint hover:text-foreground hover:bg-surface-1 transition-colors pl-8 text-[11px]"
                  >
                    <BookOpen className="w-3 h-3 flex-none" />
                    <span>Module Overview</span>
                  </Link>

                  {/* Lessons */}
                  {module.lessons.map((lesson) => {
                    const isCurrentLesson = isCurrentModule && lesson.slug === currentLessonSlug;
                    const completed = isLessonCompleted(module.slug, lesson.slug);

                    return (
                      <Link
                        key={lesson.slug}
                        href={`/${learningPath.technologySlug}/${module.slug}/${lesson.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          'flex items-center gap-2 px-3 py-2 transition-colors pl-8 font-normal',
                          isCurrentLesson
                            ? 'bg-accent/15 text-accent font-semibold border-l-2 border-accent'
                            : completed
                            ? 'text-muted-foreground hover:bg-surface-1'
                            : 'text-faint hover:text-foreground hover:bg-surface-1'
                        )}
                      >
                        {completed ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-success flex-none" />
                        ) : (
                          <span
                            className={cn(
                              'w-3.5 h-3.5 rounded-full border flex-none flex items-center justify-center text-[9px]',
                              isCurrentLesson ? 'border-accent text-accent' : 'border-border text-faint'
                            )}
                          >
                            {lesson.lessonNumber}
                          </span>
                        )}

                        <span className="truncate leading-tight">{lesson.title}</span>
                      </Link>
                    );
                  })}

                  {/* Summary / Quiz Link */}
                  <Link
                    href={`/${learningPath.technologySlug}/${module.slug}/summary`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 px-3 py-1.5 text-accent hover:bg-accent/10 transition-colors pl-8 text-[11px] font-medium"
                  >
                    <Award className="w-3.5 h-3.5 flex-none" />
                    <span>Module Summary & Quiz</span>
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 flex-none pr-6 border-r border-border/60 min-h-[calc(100vh-80px)]">
        <div className="sticky top-20 max-h-[calc(100vh-100px)] overflow-y-auto pr-2 custom-scrollbar">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile Drawer Trigger Bar */}
      <div className="lg:hidden w-full mb-6">
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="w-full p-3.5 rounded-xl bg-surface-0 border border-border flex items-center justify-between text-xs font-semibold text-foreground shadow-sm"
        >
          <div className="flex items-center gap-2">
            <Menu className="w-4 h-4 text-accent" />
            <span>Course Navigation ({percentage}% complete)</span>
          </div>
          <ChevronDown className={cn('w-4 h-4 transition-transform', mobileOpen && 'rotate-180')} />
        </button>

        {/* Mobile Accordion Drawer */}
        {mobileOpen && (
          <div className="mt-2 p-4 rounded-xl bg-surface-0 border border-border shadow-lg animate-slide-down">
            <div className="flex justify-between items-center pb-3 mb-3 border-b border-border">
              <span className="text-xs font-bold text-foreground">Course Syllabus</span>
              <button onClick={() => setMobileOpen(false)} className="p-1 text-faint hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>
            {sidebarContent}
          </div>
        )}
      </div>
    </>
  );
}
