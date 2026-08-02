import * as React from "react";
import type { Flashcard, FlashcardMeta } from "@/types";
import { FlashcardHeader } from "./FlashcardHeader";
import { FlashcardDefinitionCallout } from "./FlashcardDefinitionCallout";
import { SyntaxCard } from "./SyntaxCard";
import { ArchitectureDiagramPlaceholder } from "./ArchitectureDiagramPlaceholder";
import { BestPracticesCard } from "./BestPracticesCard";
import { CommonMistakesCard } from "./CommonMistakesCard";
import { PerformanceTipsCard } from "./PerformanceTipsCard";
import { InterviewQuestionCard } from "./InterviewQuestionCard";
import { KeyTakeawaysCard } from "./KeyTakeawaysCard";
import { RelatedConcepts } from "./RelatedConcepts";
import { ReferencesCard } from "./ReferencesCard";
import { FlashcardPagination } from "./FlashcardPagination";
import { Card } from "@/components/ui/Card";
import { Lightbulb, Briefcase } from "lucide-react";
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

      {/* Sticky Quick Navigation Outline Bar for All 12 Sections */}
      <div className="sticky top-20 z-20 mb-10 py-2.5 px-4 rounded-xl bg-surface-1/90 backdrop-blur border border-border flex items-center justify-between text-xs font-semibold text-muted-foreground overflow-x-auto gap-3 scrollbar-none shadow-sm">
        <span className="text-accent uppercase tracking-wider font-bold shrink-0">Quick Jump</span>
        <div className="flex items-center gap-3 shrink-0 text-faint font-medium">
          <a href="#definition" className="hover:text-foreground transition-colors">1. Definition</a>
          <span>•</span>
          <a href="#why-it-matters" className="hover:text-foreground transition-colors">2. Why It Matters</a>
          <span>•</span>
          {card.syntax && (
            <>
              <a href="#syntax" className="hover:text-foreground transition-colors">3. Syntax</a>
              <span>•</span>
            </>
          )}
          <a href="#example" className="hover:text-foreground transition-colors">4. Example</a>
          <span>•</span>
          <a href="#diagram" className="hover:text-foreground transition-colors">5. Blueprint</a>
          <span>•</span>
          <a href="#best-practices" className="hover:text-foreground transition-colors">6. Best Practices</a>
          <span>•</span>
          <a href="#common-mistakes" className="hover:text-foreground transition-colors">7. Mistakes</a>
          <span>•</span>
          <a href="#performance" className="hover:text-foreground transition-colors">8. Performance</a>
          <span>•</span>
          <a href="#interview-qa" className="hover:text-foreground transition-colors">9. Interview Q&amp;A</a>
          <span>•</span>
          <a href="#takeaways" className="hover:text-foreground transition-colors">10. Takeaways</a>
          <span>•</span>
          <a href="#related" className="hover:text-foreground transition-colors">11. Related</a>
          <span>•</span>
          <a href="#references" className="hover:text-foreground transition-colors">12. References</a>
        </div>
      </div>

      {/* 1. Core Definition */}
      <div id="definition">
        <FlashcardDefinitionCallout definition={card.definition} />
      </div>

      {/* 2. Why It Matters */}
      {(card.whyItMatters || (card.whyItMattersBullets && card.whyItMattersBullets.length > 0)) && (
        <section id="why-it-matters" className="mb-12 animate-slide-up scroll-mt-28" aria-labelledby="why-it-matters-heading">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-warning" />
            <h2 id="why-it-matters-heading" className="text-xl font-bold text-foreground">
              Why It Matters
            </h2>
          </div>
          <Card className="p-6 md:p-8 bg-surface-1 border-border space-y-4">
            {card.whyItMatters && (
              <p className="text-base md:text-lg text-foreground leading-relaxed">
                {card.whyItMatters}
              </p>
            )}
            {card.whyItMattersBullets && card.whyItMattersBullets.length > 0 && (
              <ul className="space-y-2.5 pt-2 border-t border-border/60">
                {card.whyItMattersBullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm md:text-base text-muted-foreground leading-relaxed">
                    <span className="text-accent font-bold mt-0.5">•</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </section>
      )}

      {/* 3. Syntax / Command */}
      {card.syntax && <SyntaxCard syntax={card.syntax} />}

      {/* 4. Practical Real-World Enterprise Example */}
      {card.realWorldExample && (
        <section id="example" className="mb-12 animate-slide-up scroll-mt-28" aria-labelledby="real-world-example-heading">
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="w-5 h-5 text-accent" />
            <h2 id="real-world-example-heading" className="text-xl font-bold text-foreground">
              Practical Enterprise Example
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

      {/* 5. Architecture Blueprint */}
      <div id="diagram" className="scroll-mt-28">
        <ArchitectureDiagramPlaceholder diagram={card.diagram} title={card.title} />
      </div>

      {/* 6. Best Practices */}
      <BestPracticesCard bestPractices={card.bestPractices} />

      {/* 7. Common Mistakes */}
      <CommonMistakesCard commonMistakes={card.commonMistakes} />

      {/* 8. Performance Considerations */}
      <PerformanceTipsCard performanceTips={card.performanceTips} />

      {/* 9. Interview Preparation (3-tiered Q&A) */}
      <div id="interview-qa" className="scroll-mt-28">
        <InterviewQuestionCard 
          interviewQuestions={card.interviewQuestions} 
          interviewQuestion={card.interviewQuestion} 
        />
      </div>

      {/* 10. Key Takeaways */}
      {card.keyTakeaways && card.keyTakeaways.length > 0 && (
        <div id="takeaways" className="scroll-mt-28">
          <KeyTakeawaysCard keyTakeaways={card.keyTakeaways} />
        </div>
      )}

      {/* 11. Related Concepts */}
      {card.relatedConcepts && card.relatedConcepts.length > 0 && (
        <div id="related" className="scroll-mt-28">
          <RelatedConcepts concepts={card.relatedConcepts} />
        </div>
      )}

      {/* 12. References */}
      <ReferencesCard references={card.references} />

      {/* MDX Content Body (if rendered directly via children) */}
      {children && (
        <div className="mb-12 prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-headings:text-foreground prose-a:text-accent hover:prose-a:text-accent/80 prose-code:text-foreground prose-code:bg-surface-2 prose-pre:bg-surface-0 prose-pre:border prose-pre:border-border animate-slide-up">
          {children}
        </div>
      )}

      {/* Previous / Next Navigation */}
      <FlashcardPagination previousCard={previousCard} nextCard={nextCard} />
    </article>
  );
}
