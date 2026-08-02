'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, ChevronRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from './Breadcrumbs';
import { ModuleHeader } from './ModuleHeader';
import { LessonCard } from './LessonCard';
import { ModuleSummary } from './ModuleSummary';
import { ProgressSidebar } from './ProgressSidebar';
import { LearningPath, LearningModule } from '@/types/learningPath';
import { Button } from '@/components/ui/Button';

export interface ModuleLandingPageViewProps {
  learningPath: LearningPath;
  module: LearningModule;
  nextModule?: LearningModule | null;
}

export function ModuleLandingPageView({
  learningPath,
  module,
  nextModule,
}: ModuleLandingPageViewProps) {
  const [completedLessons, setCompletedLessons] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const stored = localStorage.getItem('archlab_learning_progress');
      if (stored) {
        setCompletedLessons(JSON.parse(stored));
      }
    } catch {
      // Ignore storage error
    }
  }, []);

  const isLessonCompleted = (lessonSlug: string) => {
    const key = `${learningPath.technologySlug}/${module.slug}/${lessonSlug}`;
    return !!completedLessons[key];
  };

  return (
    <Container className="py-8 animate-fade-in">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Progress Sidebar */}
        <ProgressSidebar
          learningPath={learningPath}
          currentModuleSlug={module.slug}
          completedLessons={completedLessons}
        />

        {/* Main Area */}
        <main className="flex-1 w-full min-w-0 space-y-10">
          {/* Breadcrumbs */}
          <Breadcrumbs
            items={[
              { label: learningPath.technologyName, href: `/${learningPath.technologySlug}` },
              { label: `Module ${module.number}: ${module.title}` },
            ]}
          />

          {/* Module Header */}
          <ModuleHeader
            module={module}
            techSlug={learningPath.technologySlug}
            totalModulesCount={learningPath.totalModules}
          />

          {/* List of Lessons */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-1">
                  Module Syllabus
                </span>
                <h2 className="text-2xl font-bold text-foreground">
                  {module.lessons.length} Lessons in this Module
                </h2>
              </div>

              {/* Continue Learning CTA */}
              {(() => {
                const firstUnfinished = module.lessons.find((l) => !isLessonCompleted(l.slug)) || module.lessons[0];
                return (
                  <Link href={`/${learningPath.technologySlug}/${module.slug}/${firstUnfinished?.slug}`}>
                    <Button size="sm" className="gap-2 font-semibold shadow-glow">
                      <span>{module.lessons.some((l) => isLessonCompleted(l.slug)) ? 'Continue Learning' : 'Start Module'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                );
              })()}
            </div>

            <div className="space-y-4">
              {module.lessons.map((lesson) => (
                <LessonCard
                  key={lesson.slug}
                  lesson={lesson}
                  techSlug={learningPath.technologySlug}
                  moduleSlug={module.slug}
                  isCompleted={isLessonCompleted(lesson.slug)}
                />
              ))}
            </div>
          </div>

          {/* Module Summary */}
          <ModuleSummary module={module} />

          {/* Footer Next Module CTA */}
          <div className="p-6 sm:p-8 rounded-2xl bg-surface-0 border border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs text-faint uppercase font-semibold block">Next Step</span>
              <p className="text-base font-bold text-foreground">
                {nextModule ? `Module ${nextModule.number}: ${nextModule.title}` : 'End of Learning Path'}
              </p>
            </div>

            {nextModule ? (
              <Link href={`/${learningPath.technologySlug}/${nextModule.slug}`}>
                <Button size="lg" className="w-full sm:w-auto px-6 gap-2 font-semibold shadow-glow">
                  <span>Continue to Module {nextModule.number}</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            ) : (
              <Link href={`/${learningPath.technologySlug}`}>
                <Button size="lg" className="w-full sm:w-auto px-6 gap-2 font-semibold shadow-glow">
                  <span>Back to Course Overview</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            )}
          </div>
        </main>
      </div>
    </Container>
  );
}
