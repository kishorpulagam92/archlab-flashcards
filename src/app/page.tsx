import { Hero } from '@/components/home/Hero';
import { StatsBar } from '@/components/home/StatsBar';
import { LearningPathsSection } from '@/components/home/LearningPathsSection';
import { FeaturedLessonsSection } from '@/components/home/FeaturedLessonsSection';
import { WhyArchLabSection } from '@/components/home/WhyArchLabSection';
import { getAllFlashcards } from '@/lib/content';

export default function HomePage() {
  const allCards = getAllFlashcards();

  return (
    <div className="flex flex-col animate-fade-in">
      {/* Section 1: Hero */}
      <Hero />

      {/* Section 2: Statistics Bar */}
      <StatsBar />

      {/* Section 3: Learning Paths (SQL, Spark, Databricks, Kafka, Delta Lake, ADF, Fabric, Snowflake, BigQuery) */}
      <LearningPathsSection />

      {/* Section 4: Featured Lessons (Recently Updated & Popular Lessons) */}
      <FeaturedLessonsSection cards={allCards} />

      {/* Section 5: Why ArchLab (4 Cards: Structured Learning, Enterprise Examples, Architecture Diagrams, Interview Preparation) */}
      <WhyArchLabSection />
    </div>
  );
}
