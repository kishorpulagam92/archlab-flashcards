'use client';

import * as React from 'react';
import { Search as SearchIcon, Filter, SlidersHorizontal, ArrowUpDown, Layers, X, Sparkles } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { FlashcardGrid } from '@/components/flashcard/FlashcardGrid';
import { categories } from '@/config/categories';
import type { FlashcardMeta, Difficulty } from '@/types';

interface BrowseClientProps {
  initialCards: FlashcardMeta[];
}

export type SortOption = 'newest' | 'title' | 'difficulty';

export function BrowseClient({ initialCards }: BrowseClientProps) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = React.useState<string>('all');
  const [sortBy, setSortBy] = React.useState<SortOption>('newest');

  // Filter cards by search query, category, and difficulty
  const filteredCards = React.useMemo(() => {
    return initialCards.filter((card) => {
      // Category filter
      if (selectedCategory !== 'all' && card.category !== selectedCategory) {
        return false;
      }

      // Difficulty filter
      if (selectedDifficulty !== 'all' && card.difficulty !== selectedDifficulty) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesTitle = card.title.toLowerCase().includes(query);
        const matchesDef = card.definition.toLowerCase().includes(query);
        const matchesTag = card.tags.some((tag) => tag.toLowerCase().includes(query));
        const matchesCat = card.category.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDef && !matchesTag && !matchesCat) {
          return false;
        }
      }

      return true;
    });
  }, [initialCards, selectedCategory, selectedDifficulty, searchQuery]);

  // Sort filtered cards
  const sortedCards = React.useMemo(() => {
    const cardsCopy = [...filteredCards];

    if (sortBy === 'title') {
      return cardsCopy.sort((a, b) => a.title.localeCompare(b.title));
    }

    if (sortBy === 'difficulty') {
      const difficultyMap: Record<Difficulty, number> = {
        beginner: 1,
        intermediate: 2,
        advanced: 3,
      };
      return cardsCopy.sort((a, b) => difficultyMap[a.difficulty] - difficultyMap[b.difficulty]);
    }

    // Default: newest (preserve initial order)
    return cardsCopy;
  }, [filteredCards, sortBy]);

  const hasActiveFilters = selectedCategory !== 'all' || selectedDifficulty !== 'all' || searchQuery.trim() !== '';

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedDifficulty('all');
    setSortBy('newest');
  };

  return (
    <Container className="py-12 animate-fade-in space-y-8">
      {/* Page Title & Subtitle */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Library</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          Browse Flashcards
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Filter and explore data engineering, streaming, data modeling, and AI flashcards.
        </p>
      </div>

      {/* Control Bar: Search Input, Category Filter, Difficulty Filter, Sorting */}
      <div className="p-5 rounded-2xl bg-surface-1 border border-border space-y-4 shadow-sm">
        {/* Search Bar Row */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground">
            <SearchIcon className="h-5 w-5" />
          </div>
          <Input
            type="search"
            placeholder="Search by title, term, concept, or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-11 h-12 text-base bg-surface-0 border-border focus:border-accent"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Controls Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-border/40">
          {/* Category & Difficulty Dropdowns / Pills */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Category Select */}
            <div className="flex items-center gap-2">
              <label htmlFor="category-filter" className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
                <Filter className="w-3.5 h-3.5 text-accent" />
                <span>Category:</span>
              </label>
              <select
                id="category-filter"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="h-9 rounded-lg bg-surface-0 border border-border px-3 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="all">All Categories ({initialCards.length})</option>
                {categories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Select */}
            <div className="flex items-center gap-2">
              <label htmlFor="difficulty-filter" className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
                <SlidersHorizontal className="w-3.5 h-3.5 text-accent" />
                <span>Difficulty:</span>
              </label>
              <select
                id="difficulty-filter"
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="h-9 rounded-lg bg-surface-0 border border-border px-3 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="all">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2">
            <label htmlFor="sort-by" className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5 text-accent" />
              <span>Sort By:</span>
            </label>
            <select
              id="sort-by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-9 rounded-lg bg-surface-0 border border-border px-3 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="newest">Newest First</option>
              <option value="title">Title (A–Z)</option>
              <option value="difficulty">Difficulty (Beginner → Advanced)</option>
            </select>
          </div>
        </div>

        {/* Active Filter Badges Bar */}
        {hasActiveFilters && (
          <div className="flex items-center gap-2 pt-2 border-t border-border/40 text-xs text-muted-foreground">
            <span>Active filters:</span>
            {selectedCategory !== 'all' && (
              <Badge variant="outline" className="gap-1 text-accent border-accent/30">
                Category: {selectedCategory}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedCategory('all')} />
              </Badge>
            )}
            {selectedDifficulty !== 'all' && (
              <Badge variant="outline" className="gap-1 text-accent border-accent/30 capitalize">
                Difficulty: {selectedDifficulty}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedDifficulty('all')} />
              </Badge>
            )}
            {searchQuery && (
              <Badge variant="outline" className="gap-1 text-accent border-accent/30">
                Search: &quot;{searchQuery}&quot;
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSearchQuery('')} />
              </Badge>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="h-6 text-[11px] px-2 text-faint hover:text-foreground ml-auto"
            >
              Clear all
            </Button>
          </div>
        )}
      </div>

      {/* Results Count Bar */}
      <div className="flex items-center justify-between pt-2">
        <div className="text-sm font-semibold text-muted-foreground">
          Showing <span className="text-foreground font-bold">{sortedCards.length}</span> of {initialCards.length} flashcards
        </div>
      </div>

      {/* Responsive Cards Grid */}
      {sortedCards.length > 0 ? (
        <FlashcardGrid cards={sortedCards} />
      ) : (
        <div className="py-20 text-center rounded-2xl border border-dashed border-border bg-surface-0 space-y-3">
          <Layers className="w-10 h-10 text-muted-foreground mx-auto" />
          <h3 className="text-lg font-semibold text-foreground">No flashcards found</h3>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            Try adjusting your search query, selecting another category, or changing difficulty filters.
          </p>
          <Button variant="secondary" size="sm" onClick={clearFilters} className="mt-2">
            Reset All Filters
          </Button>
        </div>
      )}
    </Container>
  );
}
