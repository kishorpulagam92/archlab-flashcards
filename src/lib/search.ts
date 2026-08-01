import type { FlashcardMeta } from '@/types';

/**
 * Simple client-side fuzzy search across flashcard metadata.
 * Searches title, definition, tags, and category fields.
 *
 * @param query - The search string
 * @param cards - Array of flashcard metadata to search
 * @returns Ranked array of matching flashcards
 */
export function searchFlashcards(
  query: string,
  cards: FlashcardMeta[]
): FlashcardMeta[] {
  if (!query.trim()) return cards;

  const terms = query
    .toLowerCase()
    .split(/\s+/)
    .filter((t) => t.length > 0);

  const scored = cards
    .map((card) => {
      const searchableText = [
        card.title,
        card.definition,
        card.category,
        card.subcategory ?? '',
        ...card.tags,
      ]
        .join(' ')
        .toLowerCase();

      let score = 0;
      for (const term of terms) {
        // Exact title match — highest weight
        if (card.title.toLowerCase().includes(term)) {
          score += 10;
        }
        // Tag match
        if (card.tags.some((tag) => tag.toLowerCase().includes(term))) {
          score += 5;
        }
        // Definition match
        if (card.definition.toLowerCase().includes(term)) {
          score += 3;
        }
        // Category match
        if (card.category.toLowerCase().includes(term)) {
          score += 2;
        }
        // General text match
        if (searchableText.includes(term)) {
          score += 1;
        }
      }

      return { card, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.map(({ card }) => card);
}

/**
 * Highlight matching terms in text.
 * Returns an array of { text, highlighted } segments.
 */
export function highlightMatches(
  text: string,
  query: string
): { text: string; highlighted: boolean }[] {
  if (!query.trim()) return [{ text, highlighted: false }];

  const terms = query
    .toLowerCase()
    .split(/\s+/)
    .filter((t) => t.length > 0);

  // Build a regex matching any of the search terms
  const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');

  const parts = text.split(regex);

  return parts.map((part) => ({
    text: part,
    highlighted: terms.some(
      (term) => part.toLowerCase() === term.toLowerCase()
    ),
  }));
}
