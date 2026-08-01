import { Hero } from '@/components/home/Hero';
import { FeaturedCategories } from '@/components/home/FeaturedCategories';
import { RecentlyAdded } from '@/components/home/RecentlyAdded';
import { PopularConcepts } from '@/components/home/PopularConcepts';
import { StatsBar } from '@/components/home/StatsBar';
import { getAllCategoriesWithCounts, getAllFlashcards, getTotalCardCount } from '@/lib/content';

export default function HomePage() {
  const categories = getAllCategoriesWithCounts();
  const allCards = getAllFlashcards();
  const totalCards = getTotalCardCount();

  return (
    <div className="flex flex-col animate-fade-in">
      {/* Section 1: Hero */}
      <Hero />

      {/* Statistics Bar */}
      <StatsBar categoryCount={categories.length} cardCount={totalCards} />

      {/* Section 2: Featured Categories (SQL, Spark, Databricks, Delta Lake, Kafka, ADF, Data Modeling, Streaming, AI) */}
      <FeaturedCategories categories={categories} />

      {/* Section 3: Recently Added (6 Flashcards) */}
      <RecentlyAdded cards={allCards} />

      {/* Section 4: Popular Concepts (8 Concepts) */}
      <PopularConcepts cards={allCards} />
    </div>
  );
}
