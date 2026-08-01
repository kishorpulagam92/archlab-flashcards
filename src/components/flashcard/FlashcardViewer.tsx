import * as React from "react";
import type { Flashcard, FlashcardMeta } from "@/types";
import { FlashcardHeader } from "./FlashcardHeader";
import { FlashcardDefinitionCallout } from "./FlashcardDefinitionCallout";
import { ArchitectureDiagramPlaceholder } from "./ArchitectureDiagramPlaceholder";
import { InterviewQuestionCard } from "./InterviewQuestionCard";
import { KeyTakeawaysCard } from "./KeyTakeawaysCard";
import { RelatedConcepts } from "./RelatedConcepts";
import { FlashcardPagination } from "./FlashcardPagination";
import { Card } from "@/components/ui/Card";
import { Lightbulb, Code2, Bookmark, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface FlashcardViewerProps {
  card: Flashcard;
  categoryName: string;
  previousCard?: FlashcardMeta | null;
  nextCard?: FlashcardMeta | null;
  children?: React.ReactNode;
  className?: string;
}

export function FlashcardViewer({
  card,
  categoryName,
  previousCard = null,
  nextCard = null,
  children,
  className,
}: FlashcardViewerProps) {
  return (
    <article className={cn("max-w-4xl mx-auto w-full pb-16", className)}>
      {/* 1. Header: Title, Category Badge, Difficulty Badge, Reading Time */}
      <FlashcardHeader 
        meta={{
          id: card.id,
          slug: card.slug,
          title: card.title,
          category: card.category,
          subcategory: card.subcategory,
          difficulty: card.difficulty,
          tags: card.tags,
          readingTime: card.readingTime,
          definition: card.definition,
        }} 
        categoryName={categoryName} 
      />

      {/* Quick Documentation Navigation Outline Bar */}
      <div className="sticky top-20 z-20 mb-10 py-2.5 px-4 rounded-xl bg-surface-1/90 backdrop-blur border border-border flex items-center justify-between text-xs font-semibold text-muted-foreground overflow-x-auto gap-4 scrollbar-none shadow-sm">
        <span className="text-accent uppercase tracking-wider font-bold shrink-0">Quick Jump</span>
        <div className="flex items-center gap-3.5 shrink-0 text-faint font-medium">
          <a href="#definition" className="hover:text-foreground transition-colors">1. Definition</a>
          <span>•</span>
          <a href="#why-it-matters" className="hover:text-foreground transition-colors">2. Why It Matters</a>
          <span>•</span>
          <a href="#diagram" className="hover:text-foreground transition-colors">3. Blueprint</a>
          <span>•</span>
          <a href="#example" className="hover:text-foreground transition-colors">4. Example</a>
          <span>•</span>
          <a href="#interview-qa" className="hover:text-foreground transition-colors">5. Interview Q&amp;A</a>
          <span>•</span>
          <a href="#takeaways" className="hover:text-foreground transition-colors">6. Takeaways</a>
        </div>
      </div>

      {/* 2. Core Definition */}
      <div id="definition">
        <FlashcardDefinitionCallout definition={card.definition} />
      </div>

      {/* 3. Why It Matters */}
      {card.whyItMatters && (
        <section id="why-it-matters" className="mb-12 animate-slide-up scroll-mt-28" aria-labelledby="why-it-matters-heading">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-warning" />
            <h2 id="why-it-matters-heading" className="text-xl font-bold text-foreground">
              Why It Matters
            </h2>
          </div>
          <Card className="p-6 md:p-8 bg-surface-1 border-border">
            <p className="text-base md:text-lg text-foreground leading-relaxed">
              {card.whyItMatters}
            </p>
          </Card>
        </section>
      )}

      {/* 4. Architecture Diagram Placeholder */}
      <div id="diagram" className="scroll-mt-28">
        <ArchitectureDiagramPlaceholder diagram={card.diagram} title={card.title} />
      </div>

      {/* 5. Real-world Example / Code */}
      {card.realWorldExample && (
        <section id="example" className="mb-12 animate-slide-up scroll-mt-28" aria-labelledby="real-world-example-heading">
          <div className="flex items-center gap-2 mb-4">
            <Code2 className="w-5 h-5 text-accent" />
            <h2 id="real-world-example-heading" className="text-xl font-bold text-foreground">
              Real-World Enterprise Scenario
            </h2>
          </div>
          <Card className="p-6 md:p-8 bg-surface-1 border-border">
            <div className="prose prose-invert prose-lg max-w-none prose-code:text-accent prose-code:bg-surface-2 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-pre:bg-surface-0 prose-pre:border prose-pre:border-border">
              <p className="text-base md:text-lg text-foreground leading-relaxed whitespace-pre-line">
                {card.realWorldExample}
              </p>
            </div>
          </Card>
        </section>
      )}

      {/* 6. MDX Content Body (if rendered directly via children) */}
      {children && (
        <div className="mb-12 prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-headings:text-foreground prose-a:text-accent hover:prose-a:text-accent/80 prose-code:text-foreground prose-code:bg-surface-2 prose-pre:bg-surface-0 prose-pre:border prose-pre:border-border animate-slide-up">
          {children}
        </div>
      )}

      {/* 7. Interview Question & Model Answer */}
      {card.interviewQuestion && (
        <div id="interview-qa" className="scroll-mt-28">
          <InterviewQuestionCard interviewQuestion={card.interviewQuestion} />
        </div>
      )}

      {/* 8. Key Takeaways */}
      {card.keyTakeaways && card.keyTakeaways.length > 0 && (
        <div id="takeaways" className="scroll-mt-28">
          <KeyTakeawaysCard keyTakeaways={card.keyTakeaways} />
        </div>
      )}

      {/* 9. Related Concepts */}
      {card.relatedConcepts && card.relatedConcepts.length > 0 && (
        <div id="related" className="scroll-mt-28">
          <RelatedConcepts concepts={card.relatedConcepts} />
        </div>
      )}

      {/* 10. Previous / Next Navigation */}
      <FlashcardPagination previousCard={previousCard} nextCard={nextCard} />
    </article>
  );
}
