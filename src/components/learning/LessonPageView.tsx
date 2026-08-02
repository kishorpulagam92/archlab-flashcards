'use client';

import { useEffect, useState } from 'react';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from './Breadcrumbs';
import { ProgressSidebar } from './ProgressSidebar';
import { LessonNavigation } from './LessonNavigation';
import { LessonHero } from './LessonHero';
import { FlashcardViewer } from '@/components/flashcard/FlashcardViewer';
import { LearningPath, LearningModule, LearningLesson } from '@/types/learningPath';
import { Flashcard } from '@/types';

export interface LessonPageViewProps {
  learningPath: LearningPath;
  module: LearningModule;
  lesson: LearningLesson;
  cardData: Flashcard;
  prevLesson?: LearningLesson | null;
  nextLesson?: LearningLesson | null;
}

export function LessonPageView({
  learningPath,
  module,
  lesson,
  cardData,
  prevLesson,
  nextLesson,
}: LessonPageViewProps) {
  const [completedLessons, setCompletedLessons] = useState<Record<string, boolean>>({});

  const lessonKey = `${learningPath.technologySlug}/${module.slug}/${lesson.slug}`;
  const isCompleted = !!completedLessons[lessonKey];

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

  const handleToggleComplete = () => {
    const nextState = {
      ...completedLessons,
      [lessonKey]: !completedLessons[lessonKey],
    };
    setCompletedLessons(nextState);
    try {
      localStorage.setItem('archlab_learning_progress', JSON.stringify(nextState));
    } catch {
      // Ignore storage write error
    }
  };

  return (
    <Container className="py-8 animate-fade-in">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Progress Sidebar */}
        <ProgressSidebar
          learningPath={learningPath}
          currentModuleSlug={module.slug}
          currentLessonSlug={lesson.slug}
          completedLessons={completedLessons}
        />

        {/* Main Content Area */}
        <main className="flex-1 w-full min-w-0 space-y-8">
          {/* Breadcrumbs */}
          <Breadcrumbs
            items={[
              { label: learningPath.technologyName, href: `/${learningPath.technologySlug}` },
              { label: `Module ${module.number}: ${module.title}`, href: `/${learningPath.technologySlug}/${module.slug}` },
              { label: lesson.title },
            ]}
          />

          {/* Lesson Hero Section */}
          <LessonHero
            module={module}
            lesson={lesson}
            cardData={cardData}
          />

          {/* Lesson Content Viewer */}
          <FlashcardViewer
            card={cardData}
            categoryName={learningPath.technologyName}
          />

          {/* Bottom Lesson Navigation */}
          <LessonNavigation
            techSlug={learningPath.technologySlug}
            module={module}
            currentLesson={lesson}
            prevLesson={prevLesson}
            nextLesson={nextLesson}
            isCompleted={isCompleted}
            onToggleComplete={handleToggleComplete}
          />
        </main>
      </div>
    </Container>
  );
}
