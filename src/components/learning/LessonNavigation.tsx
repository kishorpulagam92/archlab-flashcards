'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, LayoutGrid } from 'lucide-react';
import { LearningModule, LearningLesson } from '@/types/learningPath';
import { cn } from '@/lib/utils';

export interface LessonNavigationProps {
  techSlug: string;
  module: LearningModule;
  currentLesson: LearningLesson;
  prevLesson?: LearningLesson | null;
  nextLesson?: LearningLesson | null;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
}

export function LessonNavigation({
  techSlug,
  module,
  currentLesson,
  prevLesson,
  nextLesson,
  isCompleted = false,
  onToggleComplete,
}: LessonNavigationProps) {
  const router = useRouter();

  const handleCompleteAndContinue = () => {
    if (onToggleComplete) {
      onToggleComplete();
    }
    if (nextLesson) {
      router.push(`/${techSlug}/${module.slug}/${nextLesson.slug}`);
    } else {
      router.push(`/${techSlug}/${module.slug}/summary`);
    }
  };

  return (
    <div className="pt-8 border-t border-border space-y-6">
      {/* Complete & Progress Callout */}
      <div className="p-4 sm:p-5 rounded-2xl bg-surface-0 border border-border flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleComplete}
            className={cn(
              'w-7 h-7 rounded-full border flex items-center justify-center transition-all flex-none',
              isCompleted
                ? 'bg-success border-success text-white'
                : 'border-border text-faint hover:border-accent hover:text-accent'
            )}
            title={isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
          >
            <CheckCircle2 className="w-4 h-4" />
          </button>
          <div>
            <p className="text-sm font-semibold text-foreground">
              {isCompleted ? '✓ Lesson Completed' : 'Finish this lesson'}
            </p>
            <p className="text-xs text-muted-foreground">
              {isCompleted
                ? 'Great job! You can review or continue to the next lesson.'
                : 'Mark as completed when you feel confident with the concepts.'}
            </p>
          </div>
        </div>

        <button
          onClick={handleCompleteAndContinue}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-accent text-white font-semibold text-xs sm:text-sm hover:bg-accent-hover transition-all flex items-center justify-center gap-2 shadow-glow flex-none"
        >
          <span>{nextLesson ? 'Complete & Continue' : 'Complete & View Summary'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Prev / Next / Module Grid Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Previous Lesson */}
        {prevLesson ? (
          <Link
            href={`/${techSlug}/${module.slug}/${prevLesson.slug}`}
            className="p-3.5 rounded-xl bg-surface-0 border border-border hover:border-accent/40 transition-colors group flex items-center gap-2 text-left"
          >
            <ChevronLeft className="w-4 h-4 text-faint group-hover:text-accent transition-colors flex-none" />
            <div className="min-w-0">
              <span className="text-[10px] text-faint uppercase font-semibold block">Previous</span>
              <p className="text-xs font-semibold text-foreground group-hover:text-accent transition-colors truncate">
                {prevLesson.title}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {/* Back to Module */}
        <Link
          href={`/${techSlug}/${module.slug}`}
          className="p-3.5 rounded-xl bg-surface-0 border border-border hover:border-accent/40 transition-colors group flex items-center justify-center gap-2 text-center"
        >
          <LayoutGrid className="w-4 h-4 text-faint group-hover:text-accent transition-colors flex-none" />
          <span className="text-xs font-semibold text-foreground group-hover:text-accent transition-colors">
            Back to Module
          </span>
        </Link>

        {/* Next Lesson */}
        {nextLesson ? (
          <Link
            href={`/${techSlug}/${module.slug}/${nextLesson.slug}`}
            className="p-3.5 rounded-xl bg-surface-0 border border-border hover:border-accent/40 transition-colors group flex items-center justify-end gap-2 text-right"
          >
            <div className="min-w-0">
              <span className="text-[10px] text-accent uppercase font-semibold block">Next Lesson</span>
              <p className="text-xs font-semibold text-foreground group-hover:text-accent transition-colors truncate">
                {nextLesson.title}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-accent flex-none" />
          </Link>
        ) : (
          <Link
            href={`/${techSlug}/${module.slug}/summary`}
            className="p-3.5 rounded-xl bg-surface-0 border border-accent/40 hover:border-accent transition-colors group flex items-center justify-end gap-2 text-right"
          >
            <div className="min-w-0">
              <span className="text-[10px] text-accent uppercase font-semibold block">Finish Module</span>
              <p className="text-xs font-semibold text-foreground group-hover:text-accent transition-colors truncate">
                Module Summary
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-accent flex-none" />
          </Link>
        )}
      </div>
    </div>
  );
}
