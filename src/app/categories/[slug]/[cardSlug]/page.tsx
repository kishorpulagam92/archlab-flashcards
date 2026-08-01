import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { FlashcardViewer } from '@/components/flashcard/FlashcardViewer';
import { getCategoryBySlug } from '@/config/categories';
import { getFlashcardContent, getAdjacentFlashcards, getFlashcardStaticParams } from '@/lib/content';

interface FlashcardPageProps {
  params: Promise<{ slug: string; cardSlug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return getFlashcardStaticParams();
}

export async function generateMetadata({ params }: FlashcardPageProps): Promise<Metadata> {
  const { slug, cardSlug } = await params;
  const result = getFlashcardContent(slug, cardSlug);
  if (!result) return {};

  return {
    title: `${result.card.title} | Flashcards`,
    description: result.card.definition || `Master ${result.card.title} for Data Engineering and AI interviews.`,
  };
}

export default async function FlashcardPage({ params }: FlashcardPageProps) {
  const { slug, cardSlug } = await params;
  const category = getCategoryBySlug(slug);
  
  if (!category) {
    notFound();
  }

  const result = getFlashcardContent(slug, cardSlug);
  
  if (!result) {
    notFound();
  }

  const { previousCard, nextCard } = getAdjacentFlashcards(slug, cardSlug);

  return (
    <Container className="py-10 md:py-14 animate-fade-in">
      <FlashcardViewer 
        card={result.card} 
        categoryName={category.title}
        previousCard={previousCard}
        nextCard={nextCard}
      />
    </Container>
  );
}
