import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LessonPageView } from '@/components/learning/LessonPageView';
import { getLearningPath, getLessonBySlug, learningPathsRegistry } from '@/config/learningPaths';
import { getFlashcardContent } from '@/lib/content';

interface LessonPageProps {
  params: Promise<{
    tech: string;
    moduleSlug: string;
    lessonSlug: string;
  }>;
}

export async function generateStaticParams() {
  const paramsList: { tech: string; moduleSlug: string; lessonSlug: string }[] = [];
  Object.values(learningPathsRegistry).forEach((path) => {
    path.modules.forEach((m) => {
      m.lessons.forEach((l) => {
        paramsList.push({
          tech: path.technologySlug,
          moduleSlug: m.slug,
          lessonSlug: l.slug,
        });
      });
    });
  });
  return paramsList;
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { tech, moduleSlug, lessonSlug } = await params;
  const result = getLessonBySlug(tech, moduleSlug, lessonSlug);
  if (!result) return {};

  return {
    title: `${result.lesson.title} | ${result.module.title}`,
    description: result.lesson.briefDescription,
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { tech, moduleSlug, lessonSlug } = await params;
  const learningPath = getLearningPath(tech);
  const lessonData = getLessonBySlug(tech, moduleSlug, lessonSlug);

  if (!learningPath || !lessonData) {
    notFound();
  }

  const { module, lessonIndex, lesson } = lessonData;

  // Read MDX card content
  const cardContentResult = getFlashcardContent(tech, lesson.slug);
  if (!cardContentResult) {
    notFound();
  }

  const prevLesson = lessonIndex > 0 ? module.lessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < module.lessons.length - 1 ? module.lessons[lessonIndex + 1] : null;

  return (
    <LessonPageView
      learningPath={learningPath}
      module={module}
      lesson={lesson}
      cardData={cardContentResult.card}
      prevLesson={prevLesson}
      nextLesson={nextLesson}
    />
  );
}
