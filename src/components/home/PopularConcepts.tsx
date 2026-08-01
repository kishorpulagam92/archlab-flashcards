import Link from "next/link";
import { TrendingUp, ArrowRight, BookOpen } from "lucide-react";
import type { FlashcardMeta } from "@/types";
import { Container } from "@/components/layout";
import { Card } from "@/components/ui/Card";
import { DifficultyBadge } from "@/components/flashcard/DifficultyBadge";

interface PopularConceptsProps {
  cards: FlashcardMeta[];
}

export function PopularConcepts({ cards }: PopularConceptsProps) {
  const displayCards = cards.slice(0, 8);

  if (displayCards.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-background border-t border-border">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-14">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent mb-2">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>High Frequency Topics</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Popular Concepts
            </h2>
            <p className="mt-2 text-muted-foreground max-w-xl">
              Frequently asked interview questions and essential production architectural patterns.
            </p>
          </div>
          <Link 
            href="/browse" 
            className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-hover transition-colors group"
          >
            <span>Explore all topics</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {displayCards.map((card, i) => (
            <Link 
              key={`popular-${card.category}-${card.slug}`}
              href={`/categories/${card.category}/${card.slug}`}
              className="group block outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
            >
              <Card 
                hover 
                className="p-5 h-full flex flex-col justify-between bg-surface-1 border-border hover:border-accent/40 animate-slide-up"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-medium text-faint capitalize flex items-center gap-1">
                      <BookOpen className="w-3 h-3 text-accent" />
                      {card.category.replace(/-/g, " ")}
                    </span>
                    <DifficultyBadge difficulty={card.difficulty} />
                  </div>
                  <h3 className="font-bold text-base text-foreground group-hover:text-accent transition-colors line-clamp-2 leading-snug">
                    {card.title}
                  </h3>
                </div>

                <div className="pt-4 mt-4 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground">
                  <span className="group-hover:text-foreground transition-colors font-medium">Read Flashcard</span>
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
