'use client';

import { useCallback, useMemo, useState } from 'react';
import type { FlashcardMeta } from '@/types';
import { searchFlashcards } from '@/lib/search';

/**
 * Hook for managing search state and results.
 */
export function useSearch(allCards: FlashcardMeta[] = []) {
  const [query, setQuery] = useState('');

  const results = useMemo(
    () => (query.trim() ? searchFlashcards(query, allCards) : []),
    [query, allCards]
  );

  const clearSearch = useCallback(() => setQuery(''), []);

  const hasResults = results.length > 0;
  const isSearching = query.trim().length > 0;

  return {
    query,
    setQuery,
    results,
    clearSearch,
    hasResults,
    isSearching,
  };
}
