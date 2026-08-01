'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search as SearchIcon, X, ArrowRight, CornerDownLeft, Sparkles } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/Card';
import { HighlightedText } from '@/components/ui/HighlightedText';
import { DifficultyBadge } from '@/components/flashcard/DifficultyBadge';
import { useSearch } from '@/hooks/useSearch';
import type { FlashcardMeta } from '@/types';

interface SearchClientProps {
  allCards: FlashcardMeta[];
}

export function SearchClient({ allCards }: SearchClientProps) {
  const { query, setQuery, results, isSearching, hasResults } = useSearch(allCards);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const router = useRouter();

  // Reset keyboard selected index when query changes
  React.useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Keyboard navigation handler (ArrowUp, ArrowDown, Enter, Escape)
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!hasResults) return;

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
      }
    } else if (e.key === 'Escape') {
      setQuery('');
    }
  };

  return (
    <Container className="py-12 animate-fade-in">
      <div className="max-w-4xl mx-auto space-y-8" onKeyDown={handleKeyDown}>
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Instant Search Engine</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            Search Flashcards
          </h1>
          <p className="text-lg text-muted-foreground">
            Instant search across Titles, Tags, Categories, and Keywords with live text highlighting.
          </p>
        </div>

        {/* Search Input Bar */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <SearchIcon className="h-5 w-5 text-accent" />
          </div>
          <Input
            type="search"
            placeholder="Search by Title, Tag, Category, or Keyword (e.g. Broadcast Join, SQL, RAG)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-11 pr-12 h-14 text-lg bg-surface-1 border-border-hover focus:border-accent shadow-sm"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Keyboard Navigation Legend */}
        {isSearching && hasResults && (
          <div className="flex items-center justify-between text-xs text-faint bg-surface-1 px-4 py-2 rounded-lg border border-border">
            <div className="flex items-center gap-3">
              <span><kbd className="bg-surface-2 px-1.5 py-0.5 rounded text-[10px] text-foreground">↑↓</kbd> Select Card</span>
              <span><kbd className="bg-surface-2 px-1.5 py-0.5 rounded text-[10px] text-foreground">↵</kbd> Open Card</span>
              <span><kbd className="bg-surface-2 px-1.5 py-0.5 rounded text-[10px] text-foreground">esc</kbd> Clear Search</span>
            </div>
            <span>{results.length} result{results.length !== 1 ? 's' : ''} found</span>
          </div>
        )}

        {/* Results Container */}
        <div className="pt-4">
          {isSearching && hasResults ? (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-foreground">
                Results for &quot;{query}&quot;
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.map((card, index) => {
                  const isSelected = index === selectedIndex;
                  return (
                    <Link
                      key={`${card.category}-${card.slug}`}
                      href={`/categories/${card.category}/${card.slug}`}
                      className="group block outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
                      onMouseEnter={() => setSelectedIndex(index)}
                    >
                      <Card
                        hover
                        className={`h-full flex flex-col transition-all ${
                          isSelected
                            ? 'bg-surface-1 border-accent shadow-glow'
                            : 'bg-surface-1/60 border-border hover:border-accent/40'
                        }`}
                      >
                        <CardHeader className="pb-3 flex-none">
                          <div className="flex items-center justify-between gap-3 mb-2">
                            <span className="text-xs font-semibold text-accent uppercase tracking-wider bg-accent/10 px-2.5 py-0.5 rounded-full">
                              <HighlightedText text={card.category.replace(/-/g, ' ')} query={query} />
                            </span>
                            <DifficultyBadge difficulty={card.difficulty} />
                          </div>
                          <CardTitle className="text-lg font-bold group-hover:text-accent transition-colors line-clamp-2 mt-1">
                            <HighlightedText text={card.title} query={query} />
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                          <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                            <HighlightedText text={card.definition || 'Essential data engineering concept.'} query={query} />
                          </p>
                        </CardContent>
                        {card.tags && card.tags.length > 0 && (
                          <CardFooter className="pt-0 flex-none flex flex-wrap gap-1.5 border-t border-border/40 pt-3 mt-2">
                            {card.tags.slice(0, 3).map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs bg-surface-2 text-faint">
                                #<HighlightedText text={tag} query={query} />
                              </Badge>
                            ))}
                          </CardFooter>
                        )}
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>
          ) : isSearching && !hasResults ? (
            <div className="py-20 text-center rounded-2xl border border-dashed border-border bg-surface-0 space-y-3">
              <p className="text-lg text-muted-foreground">
                No flashcards found matching &quot;{query}&quot;.
              </p>
              <p className="text-sm text-faint">
                Try searching for terms like &quot;Spark&quot;, &quot;SQL&quot;, &quot;Partition&quot;, &quot;Kafka&quot;, or &quot;RAG&quot;.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-foreground">
                  All Flashcards ({allCards.length})
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {allCards.map((card) => (
                  <Link
                    key={`${card.category}-${card.slug}`}
                    href={`/categories/${card.category}/${card.slug}`}
                    className="group block outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
                  >
                    <Card hover className="h-full flex flex-col bg-surface-1 border-border hover:border-accent/40">
                      <CardHeader className="pb-3 flex-none">
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <span className="text-xs font-semibold text-accent uppercase tracking-wider bg-accent/10 px-2.5 py-0.5 rounded-full">
                            {card.category.replace(/-/g, ' ')}
                          </span>
                          <DifficultyBadge difficulty={card.difficulty} />
                        </div>
                        <CardTitle className="text-lg font-bold group-hover:text-accent transition-colors line-clamp-2 mt-1">
                          {card.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                          {card.definition || 'Essential data engineering concept.'}
                        </p>
                      </CardContent>
                      {card.tags && card.tags.length > 0 && (
                        <CardFooter className="pt-0 flex-none flex flex-wrap gap-1.5 border-t border-border/40 pt-3 mt-2">
                          {card.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs bg-surface-2 text-faint">
                              #{tag}
                            </Badge>
                          ))}
                        </CardFooter>
                      )}
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
}
