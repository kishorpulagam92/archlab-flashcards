import { Metadata } from 'next';
import { getAllFlashcards } from '@/lib/content';
import { BrowseClient } from './BrowseClient';

export const metadata: Metadata = {
  title: 'Browse Flashcards',
  description: 'Filter, search, and browse data engineering, architecture, analytics, and AI flashcards.',
};

export default function BrowsePage() {
  const allCards = getAllFlashcards();

  return <BrowseClient initialCards={allCards} />;
}
