import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/layout/Container';
import { LearningPathView } from '@/components/learning/LearningPathView';
import { getLearningPath, learningPathsRegistry } from '@/config/learningPaths';

interface TechPageProps {
  params: Promise<{
    tech: string;
  }>;
}

export async function generateStaticParams() {
  return Object.keys(learningPathsRegistry).map((tech) => ({
    tech,
  }));
}

export async function generateMetadata({ params }: TechPageProps): Promise<Metadata> {
  const { tech } = await params;
  const learningPath = getLearningPath(tech);
  if (!learningPath) return {};

  return {
    title: `${learningPath.technologyName} — ${learningPath.subtitle} | ArchLab`,
    description: learningPath.description,
  };
}

export default async function TechLearningPathPage({ params }: TechPageProps) {
  const { tech } = await params;
  const learningPath = getLearningPath(tech);

  if (!learningPath) {
    notFound();
  }

  return (
    <Container className="py-10 animate-fade-in">
      <LearningPathView learningPath={learningPath} />
    </Container>
  );
}
