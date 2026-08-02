import { CurriculumDifficulty } from '@/config/curriculum';

export interface LearningLesson {
  lessonNumber: number;
  title: string;
  slug: string; // MDX card slug, e.g. "sql-logical-query-processing-order"
  difficulty: CurriculumDifficulty;
  learningTime: string;
  briefDescription: string;
  interviewFrequency: number; // 1-5 rating
  enterpriseImportance: number; // 1-5 rating
  prerequisites: string[];
}

export interface LearningModule {
  number: number;
  id: string; // e.g. "module-1-how-sql-actually-thinks"
  title: string;
  slug: string; // e.g. "module-1-how-sql-actually-thinks"
  description: string;
  learningObjective: string;
  skillsGained: string[];
  enterpriseApplications: string[];
  summaryKeyTakeaways: string[];
  estimatedTime: string;
  difficulty: string;
  prerequisiteModules: string[];
  lessons: LearningLesson[];
}

export interface LearningPath {
  technologySlug: string; // e.g. "sql", "spark", "kafka", "databricks"
  technologyName: string; // e.g. "SQL for Data Engineers"
  subtitle: string; // e.g. "Structured Learning Experience"
  description: string;
  totalModules: number;
  totalLessons: number;
  totalHours: string;
  level: string;
  schedule: string;
  modules: LearningModule[];
}

export interface ProgressState {
  completedLessons: Record<string, boolean>; // key: `${tech}/${moduleSlug}/${lessonSlug}`
}
