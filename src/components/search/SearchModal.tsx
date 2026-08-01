'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Search as SearchIcon, X, ArrowRight, CornerDownLeft } from 'lucide-react';
import { searchFlashcards } from '@/lib/search';
import { HighlightedText } from '@/components/ui/HighlightedText';
import { DifficultyBadge } from '@/components/flashcard/DifficultyBadge';
import type { FlashcardMeta } from '@/types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  allCards: FlashcardMeta[];
}

export function SearchModal({ isOpen, onClose, allCards }: SearchModalProps) {
  const [query, setQuery] = React.useState('');
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const router = useRouter();

  const results = React.useMemo(() => {
    return searchFlashcards(query, allCards);
  }, [query, allCards]);

  // Reset selectedIndex when results or query change
  React.useEffect(() => {
    setSelectedIndex(0);
  }, [results, query]);

  // Handle global keyboard navigation within modal (ArrowUp, ArrowDown, Enter, Escape)
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[selectedIndex]) {
        const card = results[selectedIndex];
        router.push(`/categories/${card.category}/${card.slug}`);
        onClose();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  // Prevent scrolling when modal is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-background/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-surface-1 border border-border rounded-2xl shadow-2xl overflow-hidden animate-slide-down"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Bar */}
        <div className="relative border-b border-border flex items-center px-4">
          <SearchIcon className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
          <input
            type="search"
            placeholder="Type to search Title, Tags, Category, Keywords..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full h-14 bg-transparent text-lg text-foreground placeholder:text-muted-foreground outline-none border-none"
            autoFocus
          />
          {query ? (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded text-muted-foreground hover:text-foreground mr-2"
              aria-label="Clear query"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded bg-surface-2 text-[10px] font-mono text-faint border border-border">
              ESC to close
            </kbd>
          )}
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-2 divide-y divide-border/30">
          {query.trim() !== '' && results.length === 0 ? (
            <div className="py-12 text-center text-muted-foreground space-y-2">
              <p className="text-base font-semibold">No matching flashcards</p>
              <p className="text-xs text-faint">Try searching for &quot;Spark&quot;, &quot;SQL&quot;, &quot;Kafka&quot;, or &quot;RAG&quot;</p>
            </div>
          ) : (
            results.slice(0, 10).map((card, index) => {
              const isSelected = index === selectedIndex;
              return (
                <div
                  key={`${card.category}-${card.slug}`}
                  onClick={() => {
                    router.push(`/categories/${card.category}/${card.slug}`);
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`flex items-center justify-between p-3.5 rounded-xl cursor-pointer transition-colors ${
                    isSelected ? 'bg-accent/15 border border-accent/30' : 'hover:bg-surface-2'
                  }`}
                >
                  <div className="space-y-1 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-accent bg-accent/10 px-2 py-0.5 rounded">
                        <HighlightedText text={card.category.replace(/-/g, ' ')} query={query} />
                      </span>
                      <DifficultyBadge difficulty={card.difficulty} />
                    </div>

                    <h4 className="font-bold text-base text-foreground leading-snug">
                      <HighlightedText text={card.title} query={query} />
                    </h4>

                    <p className="text-xs text-muted-foreground line-clamp-1">
                      <HighlightedText text={card.definition} query={query} />
                    </p>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    {isSelected && (
                      <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-accent">
                        <span>Select</span>
                        <CornerDownLeft className="w-3 h-3" />
                      </span>
                    )}
                    <ArrowRight className={`w-4 h-4 transition-transform ${isSelected ? 'text-accent translate-x-0.5' : 'text-faint'}`} />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Shortcut Legend */}
        <div className="px-4 py-2.5 bg-surface-0 border-t border-border flex items-center justify-between text-xs text-faint">
          <div className="flex items-center gap-3">
            <span><kbd className="bg-surface-2 px-1 rounded text-[10px]">↑↓</kbd> Navigate</span>
            <span><kbd className="bg-surface-2 px-1 rounded text-[10px]">↵</kbd> Select</span>
            <span><kbd className="bg-surface-2 px-1 rounded text-[10px]">esc</kbd> Dismiss</span>
          </div>
          <span>{results.length} result{results.length !== 1 ? 's' : ''}</span>
        </div>
      </div>
    </div>
  );
}
