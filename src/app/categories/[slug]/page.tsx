import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { FlashcardGrid } from '@/components/flashcard/FlashcardGrid';
import { categories, getCategoryBySlug } from '@/config/categories';
import { getFlashcardsByCategory } from '@/lib/content';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};

  return {
    title: category.title,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  
  if (!category) {
    notFound();
  }

  const flashcards = getFlashcardsByCategory(category.slug);

  return (
    <Container className="py-12 animate-slide-up">
      <div className="mb-12 space-y-4 max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          {category.title}
        </h1>
        <p className="text-lg text-muted-foreground">
          {category.description}
        </p>
      </div>

      {flashcards && flashcards.length > 0 ? (
        <FlashcardGrid cards={flashcards} categorySlug={category.slug} />
      ) : (
        <div className="py-24 text-center rounded-xl border border-dashed border-border bg-surface-0">
          <h3 className="mt-2 text-lg font-semibold text-foreground">Coming soon</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Flashcards for {category.title} are coming soon. Check back later!
          </p>
        </div>
      )}
    </Container>
  );
}
