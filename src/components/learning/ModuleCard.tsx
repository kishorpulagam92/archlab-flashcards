import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Lock } from 'lucide-react';
import { LearningModule } from '@/types/learningPath';
import { cn } from '@/lib/utils';

export interface ModuleCardProps {
  module: LearningModule;
  techSlug: string;
  isCompleted?: boolean;
  isLocked?: boolean;
  completedLessonsCount?: number;
  className?: string;
}

export function ModuleCard({
  module,
  techSlug,
  isCompleted = false,
  isLocked = false,
  completedLessonsCount = 0,
  className,
}: ModuleCardProps) {
  const moduleHref = `/${techSlug}/${module.slug}`;
  const totalLessons = module.lessons.length;
  const progressPercent = totalLessons > 0 ? Math.round((completedLessonsCount / totalLessons) * 100) : 0;

  return (
    <div
      className={cn(
        'p-6 rounded-2xl border transition-all flex flex-col justify-between space-y-4 group',
        isLocked
          ? 'bg-surface-0/40 border-border/50 opacity-75'
          : isCompleted
          ? 'bg-surface-0 border-success/30 hover:border-success/60'
          : 'bg-surface-0 border-border hover:border-accent/40',
        className
      )}
    >
      <div className="space-y-3">
        {/* Module Header Pill */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 font-bold text-xs text-accent flex items-center justify-center">
              M{module.number}
            </span>
            <span className="text-xs text-faint font-medium">
              {totalLessons} lessons · {module.estimatedTime}
            </span>
          </div>

          <span className="text-xs px-2.5 py-0.5 rounded-full bg-surface-2 border border-border text-faint font-medium">
            {module.difficulty}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors leading-snug">
          {module.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {module.description}
        </p>

        {/* Skills preview */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {module.skillsGained.slice(0, 3).map((skill) => (
            <span key={skill} className="text-[11px] px-2 py-0.5 rounded-full bg-surface-1 border border-border text-faint">
              {skill}
            </span>
          ))}
          {module.skillsGained.length > 3 && (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-surface-1 border border-border text-faint">
              +{module.skillsGained.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Progress & CTA Footer */}
      <div className="pt-4 border-t border-border/60 space-y-3">
        {completedLessonsCount > 0 && (
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-faint">
              <span>{completedLessonsCount} / {totalLessons} Lessons</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-surface-2 overflow-hidden">
              <div className="h-full bg-accent rounded-full transition-all duration-300" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-4">
          {isLocked ? (
            <span className="text-xs text-faint flex items-center gap-1">
              <Lock className="w-3.5 h-3.5" /> Prerequisites incomplete
            </span>
          ) : (
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-accent" /> Ready to learn
            </span>
          )}

          <Link
            href={moduleHref}
            className="px-4 py-2 rounded-xl bg-accent text-white font-medium text-xs hover:bg-accent-hover transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <span>{completedLessonsCount > 0 ? 'Continue Learning' : 'Start Module'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
