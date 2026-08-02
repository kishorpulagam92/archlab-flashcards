'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search as SearchIcon, X, ArrowRight, Sparkles, Filter, BookOpen } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/Card';
import { HighlightedText } from '@/components/ui/HighlightedText';
import { DifficultyBadge } from '@/components/flashcard/DifficultyBadge';
import { useSearch } from '@/hooks/useSearch';
import type { FlashcardMeta } from '@/types';
import { cn } from '@/lib/utils';

interface SearchClientProps {
  allCards: FlashcardMeta[];
}

export function SearchClient({ allCards }: SearchClientProps) {
  const { query, setQuery, results, isSearching, hasResults } = useSearch(allCards);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');
  const router = useRouter();

  // Reset keyboard selected index when query changes
  React.useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Quick filter categories
  const filterCategories = [
    { id: 'all', label: 'All Topics' },
    { id: 'sql', label: 'SQL Engine' },
    { id: 'spark', label: 'Apache Spark' },
    { id: 'databricks', label: 'Databricks' },
    { id: 'kafka', label: 'Kafka' },
    { id: 'data-modeling', label: 'Data Modeling' },
    { id: 'interview', label: 'Interview Questions' },
  ];

  // Filtered results
  const filteredResults = results.filter((card) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'interview') return card.tags?.includes('interview') || card.tags?.includes('interview-prep');
    return card.category.toLowerCase().includes(selectedCategory);
  });

  // Keyboard navigation handler (ArrowUp, ArrowDown, Enter, Escape)
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!filteredResults.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < filteredResults.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredResults.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredResults[selectedIndex]) {
        const card = filteredResults[selectedIndex];
        router.push(`/sql/module-1-how-sql-actually-thinks/${card.slug}`);
      }
    } else if (e.key === 'Escape') {
      setQuery('');
    }
  };

  return (
    <Container className="py-12 animate-fade-in">
      <div className="max-w-4xl mx-auto space-y-8" onKeyDown={handleKeyDown}>
        <div className="space-y-4 text-center sm:text-left">
          <Badge
            variant="outline"
            className="px-3.5 py-1 border-accent/30 text-accent bg-accent/10 rounded-full font-semibold text-xs gap-1.5 inline-flex"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Instant Search Engine
          </Badge>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground">
            Search Lessons &amp; Learning Paths
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground">
            Search across Lesson Titles, Performance Topics, Architecture Blueprints, Tags, and Interview Questions.
          </p>
        </div>

        {/* Search Input Bar */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <SearchIcon className="h-5 w-5 text-accent" />
          </div>
          <Input
            type="search"
            placeholder="Search by Title, Architecture, Performance, or Tag (e.g. Window Functions, SARGable, CDC)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-12 pr-12 h-14 text-base sm:text-lg bg-surface-1 border-border-hover focus:border-accent shadow-sm rounded-2xl"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Filter Pills Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
          <span className="text-faint font-semibold flex items-center gap-1 shrink-0 mr-1">
            <Filter className="w-3.5 h-3.5 text-accent" /> Filter:
          </span>
          {filterCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                'px-3 py-1.5 rounded-full font-medium transition-all shrink-0 border',
                selectedCategory === cat.id
                  ? 'bg-accent text-white border-accent shadow-sm'
                  : 'bg-surface-1 border-border text-muted-foreground hover:text-foreground'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Keyboard Navigation Legend */}
        {isSearching && filteredResults.length > 0 && (
          <div className="flex items-center justify-between text-xs text-faint bg-surface-1 px-4 py-2.5 rounded-xl border border-border">
            <div className="flex items-center gap-3">
              <span><kbd className="bg-surface-2 px-1.5 py-0.5 rounded text-[10px] text-foreground font-mono">↑↓</kbd> Navigate</span>
              <span><kbd className="bg-surface-2 px-1.5 py-0.5 rounded text-[10px] text-foreground font-mono">↵</kbd> Open Lesson</span>
              <span><kbd className="bg-surface-2 px-1.5 py-0.5 rounded text-[10px] text-foreground font-mono">esc</kbd> Clear</span>
            </div>
            <span className="font-mono text-accent font-semibold">{filteredResults.length} lesson{filteredResults.length !== 1 ? 's' : ''} found</span>
          </div>
        )}

        {/* Results Container */}
        <div className="pt-2">
          {isSearching && filteredResults.length > 0 ? (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-foreground">
                Results for &quot;{query}&quot;
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredResults.map((card, index) => {
                  const isSelected = index === selectedIndex;
                  return (
                    <Link
                      key={`${card.category}-${card.slug}`}
                      href={`/sql/module-1-how-sql-actually-thinks/${card.slug}`}
                      className="group block outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-2xl"
                      onMouseEnter={() => setSelectedIndex(index)}
                    >
                      <Card
                        hover
                        className={cn(
                          'h-full flex flex-col justify-between p-6 transition-all rounded-2xl',
                          isSelected
                            ? 'bg-surface-1 border-accent shadow-glow'
                            : 'bg-surface-0 border-border hover:border-accent/40'
                        )}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-xs font-mono font-bold text-accent uppercase tracking-wider bg-accent/10 px-2.5 py-0.5 rounded-full">
                              <HighlightedText text={card.category.replace(/-/g, ' ')} query={query} />
                            </span>
                            <DifficultyBadge difficulty={card.difficulty} />
                          </div>
                          <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors leading-snug">
                            <HighlightedText text={card.title} query={query} />
                          </h3>
                          <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                            <HighlightedText text={card.definition || 'Essential data engineering concept.'} query={query} />
                          </p>
                        </div>

                        <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs text-accent font-semibold group-hover:translate-x-0.5 transition-transform">
                          <span>Study Lesson</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>
          ) : isSearching && filteredResults.length === 0 ? (
            <div className="py-16 text-center rounded-2xl border border-dashed border-border bg-surface-0 space-y-3">
              <p className="text-lg font-semibold text-muted-foreground">
                No lessons found matching &quot;{query}&quot;.
              </p>
              <p className="text-xs text-faint">
                Try searching for terms like &quot;Window Functions&quot;, &quot;SARGable&quot;, &quot;Partition&quot;, &quot;CDC&quot;, or &quot;Joins&quot;.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-foreground">
                  All Lessons ({allCards.length})
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {allCards.map((card) => (
                  <Link
                    key={`${card.category}-${card.slug}`}
                    href={`/sql/module-1-how-sql-actually-thinks/${card.slug}`}
                    className="group block outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-2xl"
                  >
                    <Card hover className="h-full flex flex-col justify-between p-6 bg-surface-0 border-border hover:border-accent/40 rounded-2xl">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs font-mono font-bold text-accent uppercase tracking-wider bg-accent/10 px-2.5 py-0.5 rounded-full">
                            {card.category.replace(/-/g, ' ')}
                          </span>
                          <DifficultyBadge difficulty={card.difficulty} />
                        </div>
                        <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors leading-snug">
                          {card.title}
                        </h3>
                        <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                          {card.definition || 'Essential data engineering concept.'}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs text-accent font-semibold group-hover:translate-x-0.5 transition-transform">
                        <span>Study Lesson</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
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
