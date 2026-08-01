import { getAllFlashcards } from '@/lib/content';
import { SearchClient } from './SearchClient';

export default function SearchPage() {
  const allCards = getAllFlashcards();
  return <SearchClient allCards={allCards} />;
}
