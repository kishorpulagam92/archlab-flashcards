import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { Container } from '@/components/layout/Container';
import { ModuleDetailView } from '@/components/curriculum/ModuleDetailView';
import { sqlCurriculum } from '@/config/curriculum';
import { sqlLearningPath } from '@/config/learningPaths';

interface ModulePageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateStaticParams() {
  return sqlCurriculum.map((m) => ({
    id: m.number.toString(),
  }));
}

export async function generateMetadata({ params }: ModulePageProps): Promise<Metadata> {
  const { id } = await params;
  const moduleNumber = parseInt(id, 10);
  const module = sqlCurriculum.find((m) => m.number === moduleNumber);

  if (!module) {
    return {
      title: 'Module Not Found | ArchLab Flashcards',
    };
  }

  return {
    title: `Module ${module.number}: ${module.title} | SQL for Data Engineers`,
    description: module.description,
  };
}

export default async function ModulePage({ params }: ModulePageProps) {
  const { id } = await params;
  const moduleNumber = parseInt(id, 10);
  const targetModule = sqlLearningPath.modules.find((m) => m.number === moduleNumber);

  if (targetModule) {
    redirect(`/sql/${targetModule.slug}`);
  }

  const module = sqlCurriculum.find((m) => m.number === moduleNumber);

  if (!module) {
    notFound();
  }

  return (
    <Container className="py-12">
      <ModuleDetailView module={module} />
    </Container>
  );
}
