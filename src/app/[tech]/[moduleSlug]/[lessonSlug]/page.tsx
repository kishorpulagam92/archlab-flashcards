import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LessonPageView } from '@/components/learning/LessonPageView';
import { getLearningPath, getLessonBySlug, learningPathsRegistry } from '@/config/learningPaths';
import { getFlashcardContent } from '@/lib/content';
import { siteConfig } from '@/config/site';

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

  const { module, lesson } = result;
  const canonicalUrl = `${siteConfig.url}/${tech}/${moduleSlug}/${lessonSlug}`;
  const title = `${lesson.title} | Module ${module.number}: ${module.title}`;
  const description = `${lesson.briefDescription} Master enterprise ${tech.toUpperCase()} concepts, physical execution order, memory optimization, and interview questions.`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'article',
      siteName: siteConfig.name,
      images: [
        {
          url: `${siteConfig.url}/images/og-default.png`,
          width: 1200,
          height: 630,
          alt: lesson.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${siteConfig.url}/images/og-default.png`],
    },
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
