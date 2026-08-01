import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { FlashcardMeta } from "@/types";
import { Card } from "@/components/ui/Card";

interface FlashcardPaginationProps {
  previousCard: FlashcardMeta | null;
  nextCard: FlashcardMeta | null;
}

export function FlashcardPagination({ previousCard, nextCard }: FlashcardPaginationProps) {
  if (!previousCard && !nextCard) return null;

  return (
    <nav className="mt-16 pt-8 border-t border-border" aria-label="Flashcard pagination">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Previous Flashcard */}
        {previousCard ? (
          <Link
            href={`/categories/${previousCard.category}/${previousCard.slug}`}
            className="group block outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
          >
            <Card hover className="p-4 h-full flex flex-col justify-between bg-surface-1 border-border group-hover:border-accent/40">
              <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                <span>Previous Flashcard</span>
              </div>
              <span className="font-bold text-base text-foreground group-hover:text-accent transition-colors line-clamp-1">
                {previousCard.title}
              </span>
            </Card>
          </Link>
        ) : (
          <div />
        )}

        {/* Next Flashcard */}
        {nextCard ? (
          <Link
            href={`/categories/${nextCard.category}/${nextCard.slug}`}
            className="group block outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl sm:text-right"
          >
            <Card hover className="p-4 h-full flex flex-col justify-between bg-surface-1 border-border group-hover:border-accent/40">
              <div className="flex items-center sm:justify-end gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                <span>Next Flashcard</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
              <span className="font-bold text-base text-foreground group-hover:text-accent transition-colors line-clamp-1">
                {nextCard.title}
              </span>
            </Card>
          </Link>
        ) : (
          <div />
        )}
      </div>
    </nav>
  );
}
