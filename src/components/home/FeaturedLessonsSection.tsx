'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Sparkles, TrendingUp, Star } from 'lucide-react';
import { Container } from '@/components/layout';
import { Badge } from '@/components/ui/Badge';
import { FlashcardMeta } from '@/types';
import { cn } from '@/lib/utils';

export interface FeaturedLessonsSectionProps {
  cards: FlashcardMeta[];
}

export function FeaturedLessonsSection({ cards }: FeaturedLessonsSectionProps) {
  const [tab, setTab] = useState<'recentlyUpdated' | 'popular'>('recentlyUpdated');

  // Selected featured topics for Popular
  const popularSlugs = [
    'sql-logical-query-processing-order',
    'cdc-stream-processing-debezium',
    'mvcc-concurrency-isolation-levels',
    'window-functions-fundamentals-over-clause',
    'advanced-window-patterns-gaps-and-islands',
    'execution-plans-explain-analyze',
  ];

  const popularCards = cards.filter((c) => popularSlugs.includes(c.slug));
  const recentCards = cards.slice(0, 6);

  const displayCards = tab === 'popular' ? (popularCards.length > 0 ? popularCards : recentCards) : recentCards;

  return (
    <section className="py-16 md:py-20 bg-surface-0/40 border-y border-border">
      <Container className="space-y-8">
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="space-y-2">
            <Badge
              variant="outline"
              className="px-3 py-1 border-accent/30 text-accent bg-accent/10 rounded-full text-xs font-semibold gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" /> Featured Content
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Featured Lessons
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Explore key architectural blueprints and production gotchas across data engineering topics.
            </p>
          </div>

          {/* Tab buttons */}
          <div className="flex items-center gap-1 p-1 bg-surface-1 border border-border rounded-xl">
            <button
              onClick={() => setTab('recentlyUpdated')}
              className={cn(
                'px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5',
                tab === 'recentlyUpdated'
                  ? 'bg-accent text-white shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Sparkles className="w-3.5 h-3.5" /> Recently Updated
            </button>
            <button
              onClick={() => setTab('popular')}
              className={cn(
                'px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5',
                tab === 'popular'
                  ? 'bg-accent text-white shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <TrendingUp className="w-3.5 h-3.5" /> Popular Lessons
            </button>
          </div>
        </div>

        {/* Lessons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayCards.map((card) => (
            <Link
              key={card.id}
              href={`/sql/module-1-how-sql-actually-thinks/${card.slug}`}
              className="group block outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-2xl"
            >
              <div className="h-full p-6 rounded-2xl bg-surface-0 border border-border group-hover:border-accent/40 transition-all flex flex-col justify-between space-y-4 shadow-sm">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-accent uppercase font-bold tracking-wider">
                      {card.category}
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-surface-1 border border-border text-faint font-medium capitalize">
                      {card.difficulty}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-foreground group-hover:text-accent transition-colors leading-snug">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {card.definition}
                  </p>
                </div>

                <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs text-faint">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {card.readingTime || '15 min read'}
                  </span>
                  <span className="text-accent font-semibold group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                    Study Lesson <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="pt-2 text-center">
          <Link
            href="/browse"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface-1 border border-border hover:border-accent/40 font-semibold text-sm text-foreground transition-all shadow-sm"
          >
            <span>Browse All 58+ Lessons</span>
            <ArrowRight className="w-4 h-4 text-accent" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
