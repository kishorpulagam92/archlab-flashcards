import { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { FeaturedCategories } from '@/components/home/FeaturedCategories';
import { getAllCategoriesWithCounts } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Categories',
  description: 'Browse all flashcard categories',
};

export default function CategoriesPage() {
  const categories = getAllCategoriesWithCounts();

  return (
    <Container className="py-12 animate-fade-in">
      <div className="mb-12 space-y-4 max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          All Categories
        </h1>
        <p className="text-lg text-muted-foreground">
          Browse our collection of data engineering and AI flashcards organized by technical domain.
        </p>
      </div>
      <FeaturedCategories categories={categories} />
    </Container>
  );
}
