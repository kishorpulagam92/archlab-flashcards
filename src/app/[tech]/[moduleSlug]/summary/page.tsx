import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/layout/Container';
import { ModuleCompletion } from '@/components/learning/ModuleCompletion';
import { Breadcrumbs } from '@/components/learning/Breadcrumbs';
import { getLearningPath, getModuleBySlug, learningPathsRegistry } from '@/config/learningPaths';

interface SummaryPageProps {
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

export async function generateMetadata({ params }: SummaryPageProps): Promise<Metadata> {
  const { tech, moduleSlug } = await params;
  const learningPath = getLearningPath(tech);
  const module = getModuleBySlug(tech, moduleSlug);

  if (!learningPath || !module) return {};

  return {
    title: `Module ${module.number} Completed! | ${learningPath.technologyName}`,
    description: `Congratulations on completing Module ${module.number}: ${module.title}`,
  };
}

export default async function SummaryPage({ params }: SummaryPageProps) {
  const { tech, moduleSlug } = await params;
  const learningPath = getLearningPath(tech);
  const module = getModuleBySlug(tech, moduleSlug);

  if (!learningPath || !module) {
    notFound();
  }

  const nextModule = learningPath.modules.find((m) => m.number === module.number + 1) || null;

  return (
    <Container className="py-8 animate-fade-in space-y-6">
      <Breadcrumbs
        items={[
          { label: learningPath.technologyName, href: `/${learningPath.technologySlug}` },
          { label: `Module ${module.number}`, href: `/${learningPath.technologySlug}/${module.slug}` },
          { label: 'Module Summary' },
        ]}
      />

      <ModuleCompletion
        techSlug={tech}
        module={module}
        nextModule={nextModule}
      />
    </Container>
  );
}
