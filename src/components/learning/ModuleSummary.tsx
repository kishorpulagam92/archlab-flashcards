import { CheckCircle2, Award, Sparkles } from 'lucide-react';
import { LearningModule } from '@/types/learningPath';
import { cn } from '@/lib/utils';

export interface ModuleSummaryProps {
  module: LearningModule;
  className?: string;
}

export function ModuleSummary({ module, className }: ModuleSummaryProps) {
  return (
    <div className={cn('p-6 sm:p-8 rounded-2xl bg-surface-0 border border-border space-y-6', className)}>
      <div className="flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-wider">
        <Award className="w-4 h-4" /> Module Summary
      </div>

      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-foreground">
          Module {module.number}: Key Architectural Takeaways
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Mastering these foundational rules ensures your queries are performant, reliable, and production-ready.
        </p>
      </div>

      <div className="space-y-3 pt-2">
        {module.summaryKeyTakeaways.map((takeaway, i) => (
          <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-surface-1 border border-border/50">
            <CheckCircle2 className="w-4 h-4 text-accent flex-none mt-0.5" />
            <p className="text-sm text-muted-foreground leading-relaxed font-medium">{takeaway}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
