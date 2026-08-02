'use client';

import { Trophy, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface LearningProgressProps {
  completedCount: number;
  totalCount: number;
  label?: string;
  className?: string;
  showIcon?: boolean;
}

export function LearningProgress({
  completedCount,
  totalCount,
  label = 'Course Progress',
  className,
  showIcon = true,
}: LearningProgressProps) {
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className={cn('p-4 rounded-xl bg-surface-0 border border-border space-y-2', className)}>
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 font-medium text-foreground">
          {showIcon && <Trophy className="w-4 h-4 text-accent" />}
          <span>{label}</span>
        </div>
        <span className="font-mono text-accent font-bold">{percentage}%</span>
      </div>

      {/* Accessible Progress Track */}
      <div
        className="w-full h-2 rounded-full bg-surface-2 overflow-hidden"
        role="progressbar"
        aria-label={label}
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full bg-gradient-to-r from-accent to-accent-hover transition-all duration-500 rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-[11px] text-faint pt-0.5">
        <span className="flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-accent" /> {completedCount} of {totalCount} lessons completed
        </span>
        <span>{totalCount - completedCount} remaining</span>
      </div>
    </div>
  );
}
