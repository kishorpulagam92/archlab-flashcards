import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import type { FlashcardMeta } from "@/types";
import { Container } from "@/components/layout";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/Card";
import { DifficultyBadge } from "@/components/flashcard/DifficultyBadge";
import { Badge } from "@/components/ui/Badge";

interface RecentlyAddedProps {
  cards: FlashcardMeta[];
}

export function RecentlyAdded({ cards }: RecentlyAddedProps) {
  const displayCards = cards.slice(0, 6);

  if (displayCards.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-surface-0/50 border-t border-border">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-14">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent mb-2">
              <Clock className="w-3.5 h-3.5" />
              <span>Fresh Knowledge</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Recently Added Flashcards
            </h2>
            <p className="mt-2 text-muted-foreground max-w-xl">
              Latest technical concepts authored for Data Engineers, Architects, and Interview Candidates.
            </p>
          </div>
          <Link 
            href="/browse" 
            className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-hover transition-colors group"
          >
            <span>Browse all ({cards.length})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayCards.map((card, i) => (
            <Link 
              key={`${card.category}-${card.slug}`}
              href={`/categories/${card.category}/${card.slug}`}
              className="group block outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
            >
              <Card 
                hover 
                className="h-full flex flex-col bg-surface-1 border-border hover:border-accent/40 animate-slide-up"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <CardHeader className="pb-3 flex-none">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="text-xs font-semibold text-accent uppercase tracking-wider bg-accent/10 px-2.5 py-0.5 rounded-full">
                      {card.category.replace(/-/g, " ")}
                    </span>
                    <DifficultyBadge difficulty={card.difficulty} />
                  </div>
                  <CardTitle className="text-lg font-bold group-hover:text-accent transition-colors line-clamp-2 mt-1">
                    {card.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                    {card.definition || "Essential data engineering concept."}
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
      </Container>
    </section>
  );
}
