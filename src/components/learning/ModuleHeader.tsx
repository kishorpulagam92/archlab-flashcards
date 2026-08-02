import Link from 'next/link';
import { Briefcase, Clock, GraduationCap, Lock, Sparkles, Target, Award } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { LearningModule } from '@/types/learningPath';
import { cn } from '@/lib/utils';

const difficultyStyles: Record<string, string> = {
  Beginner: 'bg-[oklch(0.72_0.19_155/0.15)] text-[oklch(0.72_0.19_155)] border-[oklch(0.72_0.19_155/0.30)]',
  Intermediate: 'bg-[oklch(0.78_0.15_80/0.15)] text-[oklch(0.78_0.15_80)] border-[oklch(0.78_0.15_80/0.30)]',
  Advanced: 'bg-[oklch(0.68_0.20_25/0.15)] text-[oklch(0.68_0.20_25)] border-[oklch(0.68_0.20_25/0.30)]',
  Expert: 'bg-[oklch(0.68_0.18_280/0.15)] text-[oklch(0.68_0.18_280)] border-[oklch(0.68_0.18_280/0.30)]',
};

export interface ModuleHeaderProps {
  module: LearningModule;
  techSlug: string;
  totalModulesCount?: number;
}

export function ModuleHeader({ module, techSlug, totalModulesCount = 10 }: ModuleHeaderProps) {
  const diffClass = difficultyStyles[module.difficulty] || difficultyStyles.Beginner;

  return (
    <div className="relative rounded-3xl border border-accent/25 bg-gradient-to-br from-surface-0 via-surface-1 to-surface-0 p-6 sm:p-10 overflow-hidden shadow-sm space-y-6">
      <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 space-y-4">
        {/* Top Badges Row */}
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="outline" className="px-3.5 py-1 border-accent/30 text-accent bg-accent/10 rounded-full text-xs font-semibold gap-1.5">
            <GraduationCap className="w-3.5 h-3.5" />
            Module {module.number} of {totalModulesCount}
          </Badge>

          <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border', diffClass)}>
            {module.difficulty}
          </span>

          <span className="text-xs text-faint flex items-center gap-1 font-medium">
            <Clock className="w-3.5 h-3.5 text-accent" /> {module.estimatedTime}
          </span>

          <span className="text-xs text-faint font-medium">
            {module.lessons.length} Lessons
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
          {module.title}
        </h1>

        {/* Description */}
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-4xl">
          {module.description}
        </p>

        {/* Prerequisites */}
        {module.prerequisiteModules.length > 0 && (
          <div className="pt-1 flex items-center gap-2 text-xs text-faint flex-wrap">
            <Lock className="w-3.5 h-3.5 text-accent" />
            <span>Recommended prerequisites: </span>
            {module.prerequisiteModules.map((pSlug) => (
              <Link
                key={pSlug}
                href={`/${techSlug}/${pSlug}`}
                className="px-2.5 py-0.5 rounded-full bg-surface-2 border border-border text-foreground hover:border-accent/40 font-medium transition-colors"
              >
                {pSlug.replace(/^module-(\d+)-.*/, 'Module $1')}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Mini Course Dashboard Grid (Objectives, Skills, Scenarios, Interview Topics) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border/60">
        {/* Learning Objective */}
        <div className="p-4 sm:p-5 rounded-2xl bg-surface-0/70 border border-border/70 space-y-1.5">
          <p className="text-xs font-semibold text-accent uppercase tracking-wider flex items-center gap-1.5">
            <Target className="w-4 h-4" /> Learning Objective
          </p>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {module.learningObjective}
          </p>
        </div>

        {/* Skills You'll Learn */}
        <div className="p-4 sm:p-5 rounded-2xl bg-surface-0/70 border border-border/70 space-y-2">
          <p className="text-xs font-semibold text-accent uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" /> Skills You'll Learn
          </p>
          <div className="flex flex-wrap gap-1.5">
            {module.skillsGained.map((skill) => (
              <span key={skill} className="px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/20 text-accent font-medium text-xs">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Enterprise Scenarios */}
        <div className="p-4 sm:p-5 rounded-2xl bg-surface-0/70 border border-border/70 space-y-2">
          <p className="text-xs font-semibold text-accent uppercase tracking-wider flex items-center gap-1.5">
            <Briefcase className="w-4 h-4" /> Enterprise Scenarios
          </p>
          <ul className="space-y-1 text-xs text-muted-foreground">
            {module.enterpriseApplications.map((app, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent flex-none mt-1.5" />
                <span className="leading-snug">{app}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interview Topics */}
        <div className="p-4 sm:p-5 rounded-2xl bg-surface-0/70 border border-border/70 space-y-2">
          <p className="text-xs font-semibold text-accent uppercase tracking-wider flex items-center gap-1.5">
            <Award className="w-4 h-4" /> Interview Topics
          </p>
          <div className="flex flex-wrap gap-1.5">
            {module.lessons.map((l) => (
              <span key={l.slug} className="px-2.5 py-0.5 rounded-full bg-surface-2 border border-border text-foreground font-mono text-[11px]">
                {l.title.split(':')[0]}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
