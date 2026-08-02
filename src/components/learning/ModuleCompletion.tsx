import Link from 'next/link';
import {
  Trophy,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  GraduationCap,
  Briefcase,
  Award,
} from 'lucide-react';
import { LearningModule, LearningPath } from '@/types/learningPath';
import { Button } from '@/components/ui/Button';

export interface ModuleCompletionProps {
  techSlug: string;
  module: LearningModule;
  nextModule?: LearningModule | null;
}

export function ModuleCompletion({ techSlug, module, nextModule }: ModuleCompletionProps) {
  return (
    <div className="max-w-4xl mx-auto py-8 space-y-8 animate-slide-up">
      {/* Celebration Header Card */}
      <div className="relative rounded-3xl border border-accent/30 bg-gradient-to-br from-surface-0 via-surface-1 to-surface-0 p-8 sm:p-12 text-center overflow-hidden shadow-glow space-y-6">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-accent/15 border border-accent/30 text-accent flex items-center justify-center shadow-lg">
            <Trophy className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <span className="text-xs font-semibold text-accent uppercase tracking-widest">
              Module {module.number} Complete!
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
              Congratulations!
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto pt-1">
              You have successfully completed <strong className="text-foreground">Module {module.number}: {module.title}</strong>
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-border/60">
          <div className="p-4 rounded-xl bg-surface-0/60 border border-border/60 flex flex-col items-center justify-center text-center">
            <CheckCircle2 className="w-4 h-4 text-accent mb-1" />
            <span className="text-xl font-bold text-foreground">{module.lessons.length}</span>
            <span className="text-xs text-faint">Lessons Completed</span>
          </div>

          <div className="p-4 rounded-xl bg-surface-0/60 border border-border/60 flex flex-col items-center justify-center text-center">
            <Clock className="w-4 h-4 text-accent mb-1" />
            <span className="text-lg font-bold text-foreground leading-tight">{module.estimatedTime.split(' ')[0]} {module.estimatedTime.split(' ')[1]}</span>
            <span className="text-xs text-faint">Learning Time</span>
          </div>

          <div className="p-4 rounded-xl bg-surface-0/60 border border-border/60 flex flex-col items-center justify-center text-center">
            <Sparkles className="w-4 h-4 text-accent mb-1" />
            <span className="text-xl font-bold text-foreground">{module.skillsGained.length}</span>
            <span className="text-xs text-faint">Skills Mastered</span>
          </div>

          <div className="p-4 rounded-xl bg-surface-0/60 border border-border/60 flex flex-col items-center justify-center text-center">
            <GraduationCap className="w-4 h-4 text-accent mb-1" />
            <span className="text-xl font-bold text-foreground">{module.difficulty}</span>
            <span className="text-xs text-faint">Level Cleared</span>
          </div>
        </div>
      </div>

      {/* Concepts & Skills Mastered */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Concepts Mastered */}
        <div className="p-6 rounded-2xl bg-surface-0 border border-border space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-wider">
            <Award className="w-4 h-4" /> Concepts Mastered
          </div>
          <div className="space-y-2.5">
            {module.summaryKeyTakeaways.map((takeaway, i) => (
              <div key={i} className="flex items-start gap-2.5 text-xs text-muted-foreground leading-relaxed">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent flex-none mt-0.5" />
                <span>{takeaway}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skills & Interview Topics */}
        <div className="p-6 rounded-2xl bg-surface-0 border border-border space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-wider">
            <Briefcase className="w-4 h-4" /> Key Skills & Interview Readiness
          </div>
          <div className="space-y-3">
            <div>
              <span className="text-[11px] text-faint uppercase font-semibold block mb-1.5">Key Skills Learned</span>
              <div className="flex flex-wrap gap-1.5">
                {module.skillsGained.map((skill) => (
                  <span key={skill} className="px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-medium text-xs">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] text-faint uppercase font-semibold block mb-1.5">Production Applications</span>
              <ul className="space-y-1 text-xs text-muted-foreground">
                {module.enterpriseApplications.slice(0, 2).map((app, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-accent" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Button Row */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-surface-0 border border-border">
        <div>
          <span className="text-xs text-faint uppercase font-semibold block">Up Next</span>
          <p className="text-base font-bold text-foreground">
            {nextModule ? `Module ${nextModule.number}: ${nextModule.title}` : 'All Modules Completed!'}
          </p>
        </div>

        {nextModule ? (
          <Link href={`/${techSlug}/${nextModule.slug}`}>
            <Button size="lg" className="w-full sm:w-auto px-8 gap-2 font-semibold shadow-glow">
              <span>Continue to Module {nextModule.number}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        ) : (
          <Link href={`/${techSlug}`}>
            <Button size="lg" className="w-full sm:w-auto px-8 gap-2 font-semibold shadow-glow">
              <span>View Course Certificate / Summary</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
