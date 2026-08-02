import { sqlCurriculum, curriculumMeta } from '@/config/curriculum';
import { LearningPath, LearningModule } from '@/types/learningPath';

const sqlModuleSlugs: Record<number, string> = {
  1: 'module-1-how-sql-actually-thinks',
  2: 'module-2-building-a-solid-schema',
  3: 'module-3-assembling-data-joins-set-operations',
  4: 'module-4-aggregating-summarizing-data',
  5: 'module-5-advanced-query-design-ctes-subqueries',
  6: 'module-6-analytical-sql-window-functions',
  7: 'module-7-query-performance-engineering',
  8: 'module-8-data-warehouse-design-modeling',
  9: 'module-9-production-data-pipelines-mvcc-security',
  10: 'module-10-real-time-data-engineering-cdc',
};

export const sqlLearningPath: LearningPath = {
  technologySlug: 'sql',
  technologyName: curriculumMeta.title,
  subtitle: curriculumMeta.subtitle,
  description:
    'A structured 10-module, 58-lesson SQL curriculum designed like a professional certification course. Progress naturally from query execution fundamentals through data warehouse architecture and real-time CDC pipelines.',
  totalModules: curriculumMeta.totalModules,
  totalLessons: curriculumMeta.totalFlashcards,
  totalHours: curriculumMeta.totalHours,
  level: curriculumMeta.level,
  schedule: curriculumMeta.schedule,
  modules: sqlCurriculum.map((m): LearningModule => {
    const slug = sqlModuleSlugs[m.number] || `module-${m.number}`;
    return {
      number: m.number,
      id: slug,
      slug,
      title: m.title,
      description: m.description,
      learningObjective: m.learningObjective,
      skillsGained: m.skillsGained,
      enterpriseApplications: m.enterpriseApplications,
      summaryKeyTakeaways: m.summaryKeyTakeaways,
      estimatedTime: m.estimatedTime,
      difficulty: m.difficulty,
      prerequisiteModules: m.prerequisiteModules.map((p) => sqlModuleSlugs[p] || `module-${p}`),
      lessons: m.flashcards.map((f) => ({
        lessonNumber: f.learningOrder,
        title: f.improvedTitle,
        slug: f.slug,
        difficulty: f.difficulty,
        learningTime: f.estimatedReadingTime,
        briefDescription: f.learningGoal,
        interviewFrequency: f.interviewImportance,
        enterpriseImportance: f.enterpriseImportance,
        prerequisites: f.prerequisiteFlashcards,
      })),
    };
  }),
};

/**
 * Registry of available Learning Paths.
 * Designed so future technologies (spark, kafka, databricks, etc.) can be registered here cleanly.
 */
export const learningPathsRegistry: Record<string, LearningPath> = {
  sql: sqlLearningPath,
};

export function getLearningPath(techSlug: string): LearningPath | null {
  return learningPathsRegistry[techSlug] || null;
}

export function getModuleBySlug(techSlug: string, moduleSlug: string): LearningModule | null {
  const path = getLearningPath(techSlug);
  if (!path) return null;
  return path.modules.find((m) => m.slug === moduleSlug || m.number.toString() === moduleSlug) || null;
}

export function getLessonBySlug(
  techSlug: string,
  moduleSlug: string,
  lessonSlug: string
): { module: LearningModule; lessonIndex: number; lesson: LearningModule['lessons'][0] } | null {
  const module = getModuleBySlug(techSlug, moduleSlug);
  if (!module) return null;
  const index = module.lessons.findIndex((l) => l.slug === lessonSlug);
  if (index === -1) return null;
  return {
    module,
    lessonIndex: index,
    lesson: module.lessons[index],
  };
}
