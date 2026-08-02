import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ModuleLandingPageView } from '@/components/learning/ModuleLandingPageView';
import { getLearningPath, getModuleBySlug, learningPathsRegistry } from '@/config/learningPaths';

interface ModulePageProps {
  params: Promise<{
    tech: string;
    moduleSlug: string;
  }>;
}

export async function generateStaticParams() {
  const paramsList: { tech: string; moduleSlug: string }[] = [];
  Object.values(learningPathsRegistry).forEach((path) => {
    path.modules.forEach((m) => {
      paramsList.push({
        tech: path.technologySlug,
        moduleSlug: m.slug,
      });
    });
  });
  return paramsList;
}

export async function generateMetadata({ params }: ModulePageProps): Promise<Metadata> {
  const { tech, moduleSlug } = await params;
  const learningPath = getLearningPath(tech);
  const module = getModuleBySlug(tech, moduleSlug);

  if (!learningPath || !module) return {};

  return {
    title: `Module ${module.number}: ${module.title} | ${learningPath.technologyName}`,
    description: module.description,
  };
}

export default async function ModulePage({ params }: ModulePageProps) {
  const { tech, moduleSlug } = await params;
  const learningPath = getLearningPath(tech);
  const module = getModuleBySlug(tech, moduleSlug);

  if (!learningPath || !module) {
    notFound();
  }

  const nextModule = learningPath.modules.find((m) => m.number === module.number + 1) || null;

  return (
    <ModuleLandingPageView
      learningPath={learningPath}
      module={module}
      nextModule={nextModule}
    />
  );
}
