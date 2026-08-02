import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock, Star } from 'lucide-react';
import { LearningLesson } from '@/types/learningPath';
import { cn } from '@/lib/utils';

function StarRating({ value, max = 5 }: { value: number; max?: number }) {
  return (
    <div className="flex gap-0.5" title={`Interview Frequency: ${value}/5`}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          className={cn('w-3 h-3', i < value ? 'fill-warning text-warning' : 'fill-surface-3 text-surface-3')}
        />
      ))}
    </div>
  );
}

export interface LessonCardProps {
  lesson: LearningLesson;
  techSlug: string;
  moduleSlug: string;
  isCompleted?: boolean;
  className?: string;
}

export function LessonCard({ lesson, techSlug, moduleSlug, isCompleted = false, className }: LessonCardProps) {
  const lessonHref = `/${techSlug}/${moduleSlug}/${lesson.slug}`;

  return (
    <div
      className={cn(
        'p-5 sm:p-6 rounded-2xl bg-surface-0 border transition-all space-y-4 group',
        isCompleted ? 'border-success/30 bg-success/5' : 'border-border hover:border-accent/40',
        className
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-4 flex-1 min-w-0">
          <span
            className={cn(
              'flex-none w-9 h-9 rounded-xl border font-extrabold text-sm flex items-center justify-center mt-0.5',
              isCompleted
                ? 'bg-success/20 border-success/30 text-success'
                : 'bg-accent/10 border-accent/20 text-accent'
            )}
          >
            {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : lesson.lessonNumber}
          </span>

          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-faint">Lesson {lesson.lessonNumber}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-surface-2 border border-border text-faint font-medium">
                {lesson.difficulty}
              </span>
              <span className="text-xs text-faint flex items-center gap-1">
                <Clock className="w-3 h-3" /> {lesson.learningTime}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-foreground group-hover:text-accent transition-colors leading-snug">
              {lesson.title}
            </h3>
          </div>
        </div>

        <Link
          href={lessonHref}
          className={cn(
            'flex-none px-4 py-2 rounded-xl font-medium text-xs transition-all flex items-center gap-1.5 shadow-sm',
            isCompleted
              ? 'bg-surface-2 text-foreground hover:bg-surface-3'
              : 'bg-accent text-white hover:bg-accent-hover'
          )}
        >
          <span>{isCompleted ? 'Review Lesson' : 'Start Lesson'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Brief Description */}
      <p className="text-sm text-muted-foreground leading-relaxed pl-0 sm:pl-13">
        {lesson.briefDescription}
      </p>

      {/* Metadata footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-border/60 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-faint">Interview Frequency:</span>
          <StarRating value={lesson.interviewFrequency} />
        </div>

        {lesson.prerequisites.length > 0 && (
          <div className="flex items-center gap-1.5 text-faint">
            <span>Prereqs: </span>
            {lesson.prerequisites.map((p) => (
              <span key={p} className="px-2 py-0.5 rounded bg-surface-2 text-foreground font-mono text-[11px]">
                {p}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
