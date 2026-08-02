'use client';

import { useEffect, useState } from 'react';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from './Breadcrumbs';
import { ProgressSidebar } from './ProgressSidebar';
import { LessonNavigation } from './LessonNavigation';
import { LessonHero } from './LessonHero';
import { TableOfContents } from './TableOfContents';
import { FlashcardViewer } from '@/components/flashcard/FlashcardViewer';
import { LearningPath, LearningModule, LearningLesson } from '@/types/learningPath';
import { Flashcard } from '@/types';
import { siteConfig } from '@/config/site';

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

  const lessonUrl = `${siteConfig.url}/${learningPath.technologySlug}/${module.slug}/${lesson.slug}`;
  const moduleUrl = `${siteConfig.url}/${learningPath.technologySlug}/${module.slug}`;
  const techUrl = `${siteConfig.url}/${learningPath.technologySlug}`;

  // Table of Contents Section Items
  const tocItems = [
    { id: 'problem-statement', label: '1. Business Problem' },
    { id: 'core-concept', label: '2. Core Concept' },
    { id: 'diagram', label: '3. Architecture Blueprint' },
    { id: 'execution-flow', label: '4. Execution Flow' },
    { id: 'enterprise-example', label: '5. Enterprise Example' },
    { id: 'production-sql', label: '6. Production SQL' },
    { id: 'performance', label: '7. Performance' },
    { id: 'best-practices', label: '8. Best Practices' },
    { id: 'common-mistakes', label: '9. Mistakes' },
    { id: 'senior-notes', label: '10. Senior Notes' },
    { id: 'interview-qa', label: '11. Interview Q&A' },
    { id: 'summary', label: '12. Summary' },
  ];

  // 1. Breadcrumb JSON-LD Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteConfig.url,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Learn',
        item: techUrl,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: learningPath.technologyName,
        item: techUrl,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: `Module ${module.number}: ${module.title}`,
        item: moduleUrl,
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: lesson.title,
        item: lessonUrl,
      },
    ],
  };

  // 2. TechArticle JSON-LD Schema
  const techArticleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': lessonUrl,
    },
    headline: lesson.title,
    description: lesson.briefDescription,
    proficiencyLevel: lesson.difficulty,
    dependencies: lesson.prerequisites.join(', '),
    articleSection: module.title,
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    author: {
      '@type': 'Organization',
      name: 'ArchLab Engineering Team',
    },
  };

  // 3. LearningResource JSON-LD Schema
  const learningResourceSchema = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: lesson.title,
    description: lesson.briefDescription,
    learningResourceType: 'Lesson',
    educationalLevel: lesson.difficulty,
    timeRequired: `PT${parseInt(lesson.learningTime, 10) || 15}M`,
    isPartOf: {
      '@type': 'Course',
      name: `${learningPath.technologyName} — ${module.title}`,
      url: moduleUrl,
    },
  };

  return (
    <Container className="py-8 animate-fade-in">
      {/* Embedded JSON-LD Microdata Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(techArticleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(learningResourceSchema) }}
      />

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Persistent Course Progress Sidebar */}
        <ProgressSidebar
          learningPath={learningPath}
          currentModuleSlug={module.slug}
          currentLessonSlug={lesson.slug}
          completedLessons={completedLessons}
        />

        {/* Center Main Content Area */}
        <main className="flex-1 w-full min-w-0 space-y-8">
          {/* Breadcrumbs */}
          <Breadcrumbs
            items={[
              { label: 'Learn', href: `/${learningPath.technologySlug}` },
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

          {/* Mobile Collapsible TOC */}
          <TableOfContents items={tocItems} />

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

        {/* Right Desktop Sticky Table of Contents (TOC) */}
        <TableOfContents items={tocItems} />
      </div>
    </Container>
  );
}
