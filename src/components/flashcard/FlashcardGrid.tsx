import Link from "next/link";
import { FlashcardMeta as FlashcardMetaType } from "@/types";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/Card";
import { DifficultyBadge } from "./DifficultyBadge";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export interface FlashcardGridProps {
  cards: FlashcardMetaType[];
  categorySlug?: string;
  className?: string;
}

export function FlashcardGrid({ cards, categorySlug, className }: FlashcardGridProps) {
  if (cards.length === 0) {
    return (
      <div className="py-12 text-center text-muted-foreground bg-surface-0 rounded-lg border border-border border-dashed">
        <p>No flashcards found in this category yet.</p>
      </div>
    );
  }

  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6", className)}>
      {cards.map((card, i) => {
        const slug = categorySlug ?? card.category;
        return (
          <Link 
            key={card.slug} 
            href={`/categories/${slug}/${card.slug}`}
            className="group block outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
          >
            <Card 
              hover 
              className="h-full flex flex-col animate-slide-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <CardHeader className="pb-3 flex-none">
                <div className="flex justify-between items-start gap-4 mb-2">
                  <CardTitle className="text-lg line-clamp-2 group-hover:text-accent transition-colors">
                    {card.title}
                  </CardTitle>
                  <DifficultyBadge difficulty={card.difficulty} />
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {card.definition || "No definition provided."}
                </p>
              </CardContent>
              {card.tags && card.tags.length > 0 && (
                <CardFooter className="pt-0 flex-none flex flex-wrap gap-1.5">
                  {card.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs bg-surface-1 text-faint hover:bg-surface-2">
                      {tag}
                    </Badge>
                  ))}
                  {card.tags.length > 3 && (
                    <Badge variant="secondary" className="text-xs bg-surface-1 text-faint">
                      +{card.tags.length - 3}
                    </Badge>
                  )}
                </CardFooter>
              )}
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
