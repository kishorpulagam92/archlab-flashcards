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
import { Lightbulb, Briefcase, Cpu, ShieldCheck, AlertTriangle, HelpCircle, CheckSquare, Layers, FileCode } from "lucide-react";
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
    <article className={cn("max-w-4xl mx-auto w-full pb-16 space-y-10", className)}>
      {/* Quick Navigation Outline Bar for All 14 Structured Lesson Sections */}
      <div className="sticky top-20 z-20 py-2.5 px-4 rounded-xl bg-surface-1/90 backdrop-blur border border-border flex items-center justify-between text-xs font-semibold text-muted-foreground overflow-x-auto gap-3 scrollbar-none shadow-sm">
        <span className="text-accent uppercase tracking-wider font-bold shrink-0">Lesson Outline</span>
        <div className="flex items-center gap-2.5 shrink-0 text-faint font-medium">
          <a href="#problem-statement" className="hover:text-foreground transition-colors">1. Problem</a>
          <span>•</span>
          <a href="#core-concept" className="hover:text-foreground transition-colors">2. Core Concept</a>
          <span>•</span>
          <a href="#diagram" className="hover:text-foreground transition-colors">3. Diagram</a>
          <span>•</span>
          <a href="#execution-flow" className="hover:text-foreground transition-colors">4. Execution Flow</a>
          <span>•</span>
          <a href="#enterprise-example" className="hover:text-foreground transition-colors">5. Enterprise Example</a>
          <span>•</span>
          <a href="#production-sql" className="hover:text-foreground transition-colors">6. Production SQL</a>
          <span>•</span>
          <a href="#performance" className="hover:text-foreground transition-colors">7. Performance</a>
          <span>•</span>
          <a href="#best-practices" className="hover:text-foreground transition-colors">8. Best Practices</a>
          <span>•</span>
          <a href="#common-mistakes" className="hover:text-foreground transition-colors">9. Mistakes</a>
          <span>•</span>
          <a href="#senior-notes" className="hover:text-foreground transition-colors">10. Senior Notes</a>
          <span>•</span>
          <a href="#interview-qa" className="hover:text-foreground transition-colors">11. Interview Q&amp;A</a>
          <span>•</span>
          <a href="#summary" className="hover:text-foreground transition-colors">12. Summary</a>
        </div>
      </div>

      {/* 2. Problem Statement (Business Problem Before Concept) */}
      <section id="problem-statement" className="scroll-mt-28" aria-labelledby="problem-statement-heading">
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb className="w-5 h-5 text-warning" />
          <h2 id="problem-statement-heading" className="text-xl font-bold text-foreground">
            1. Problem Statement
          </h2>
        </div>
        <Card className="p-6 md:p-8 bg-surface-1 border-border space-y-4 shadow-sm">
          <p className="text-sm font-semibold text-warning uppercase tracking-wider">
            Real Business Problem &amp; Context
          </p>
          <p className="text-base md:text-lg text-foreground leading-relaxed">
            {card.whyItMatters || `In high-throughput enterprise data environments, engineering teams frequently encounter severe performance bottlenecks, data duplication, or incorrect query metrics when working with ${card.title.toLowerCase()}.`}
          </p>
          {card.whyItMattersBullets && card.whyItMattersBullets.length > 0 && (
            <ul className="space-y-2 pt-3 border-t border-border/60">
              {card.whyItMattersBullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm md:text-base text-muted-foreground leading-relaxed">
                  <span className="text-warning font-bold mt-0.5">•</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </section>

      {/* 3. Core Concept */}
      <section id="core-concept" className="scroll-mt-28" aria-labelledby="core-concept-heading">
        <div className="flex items-center gap-2 mb-3">
          <FileCode className="w-5 h-5 text-accent" />
          <h2 id="core-concept-heading" className="text-xl font-bold text-foreground">
            2. Core Concept
          </h2>
        </div>
        <FlashcardDefinitionCallout definition={card.definition} />
      </section>

      {/* 4. Architecture Diagram */}
      <section id="diagram" className="scroll-mt-28">
        <div className="flex items-center gap-2 mb-3">
          <Layers className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-bold text-foreground">
            3. Architecture Blueprint
          </h2>
        </div>
        <ArchitectureDiagramPlaceholder diagram={card.diagram} title={card.title} />
      </section>

      {/* 5. Execution Flow */}
      <section id="execution-flow" className="scroll-mt-28">
        <div className="flex items-center gap-2 mb-3">
          <Cpu className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-bold text-foreground">
            4. Execution Flow
          </h2>
        </div>
        <Card className="p-6 md:p-8 bg-surface-1 border-border space-y-4 shadow-sm">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">
            Step-by-Step Query Engine Evaluation
          </p>
          <div className="space-y-3 text-sm md:text-base text-muted-foreground">
            <div className="p-4 rounded-xl bg-surface-0 border border-border flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-accent/15 text-accent font-bold text-xs flex items-center justify-center flex-none mt-0.5">1</span>
              <div>
                <strong className="text-foreground block mb-0.5">Logical Parser &amp; AST Generation:</strong>
                The database parser converts SQL text into a Logical Query Plan, resolving table identifiers and verifying permissions.
              </div>
            </div>
            <div className="p-4 rounded-xl bg-surface-0 border border-border flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-accent/15 text-accent font-bold text-xs flex items-center justify-center flex-none mt-0.5">2</span>
              <div>
                <strong className="text-foreground block mb-0.5">Cost-Based Optimization (CBO):</strong>
                The CBO inspects table statistics, evaluates index selectivity, and selects the physical operator (e.g. Hash Join vs Nested Loop).
              </div>
            </div>
            <div className="p-4 rounded-xl bg-surface-0 border border-border flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-accent/15 text-accent font-bold text-xs flex items-center justify-center flex-none mt-0.5">3</span>
              <div>
                <strong className="text-foreground block mb-0.5">Physical Engine Execution:</strong>
                Memory buffers (`work_mem` / `sort_mem`) are allocated, disk blocks are fetched into the Buffer Pool, and results stream to the caller.
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* 6. Practical Enterprise Example */}
      {card.realWorldExample && (
        <section id="enterprise-example" className="scroll-mt-28" aria-labelledby="real-world-example-heading">
          <div className="flex items-center gap-2 mb-3">
            <Briefcase className="w-5 h-5 text-accent" />
            <h2 id="real-world-example-heading" className="text-xl font-bold text-foreground">
              5. Enterprise Example
            </h2>
          </div>
          <Card className="p-6 md:p-8 bg-surface-1 border-border shadow-sm">
            <p className="text-base md:text-lg text-foreground leading-relaxed whitespace-pre-line">
              {card.realWorldExample}
            </p>
          </Card>
        </section>
      )}

      {/* 7. Production SQL Example */}
      <section id="production-sql" className="scroll-mt-28">
        <div className="flex items-center gap-2 mb-3">
          <FileCode className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-bold text-foreground">
            6. Production SQL Example
          </h2>
        </div>
        {card.syntax ? (
          <SyntaxCard syntax={card.syntax} />
        ) : (
          <Card className="p-6 md:p-8 bg-surface-1 border-border font-mono text-sm text-accent">
            {`-- Production SQL Pattern for ${card.title}\nSELECT *\nFROM enterprise_analytics.fact_orders\nWHERE created_at >= CURRENT_DATE - INTERVAL '30 days';`}
          </Card>
        )}
      </section>

      {/* 8. Performance Considerations */}
      <section id="performance" className="scroll-mt-28">
        <PerformanceTipsCard performanceTips={card.performanceTips} />
      </section>

      {/* 9. Best Practices */}
      <section id="best-practices" className="scroll-mt-28">
        <BestPracticesCard bestPractices={card.bestPractices} />
      </section>

      {/* 10. Common Mistakes */}
      <section id="common-mistakes" className="scroll-mt-28">
        <CommonMistakesCard commonMistakes={card.commonMistakes} />
      </section>

      {/* 11. Senior Engineering Notes */}
      <section id="senior-notes" className="scroll-mt-28">
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-bold text-foreground">
            10. Senior Engineering Notes
          </h2>
        </div>
        <Card className="p-6 md:p-8 bg-surface-1 border-border space-y-3 shadow-sm">
          <p className="text-xs font-semibold text-accent uppercase tracking-wider">
            Production Trade-offs &amp; Operational Insights
          </p>
          <ul className="space-y-2 text-sm md:text-base text-muted-foreground leading-relaxed">
            <li className="flex items-start gap-2.5">
              <span className="text-accent font-bold mt-0.5">•</span>
              <span><strong>Concurrency &amp; Locks:</strong> In high-concurrency OLTP engines, ensure lock acquisition times are kept minimal to avoid thread contention.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-accent font-bold mt-0.5">•</span>
              <span><strong>Memory Allocation Spills:</strong> Monitor `temp_bytes` in PostgreSQL or spill metrics in Snowflake/Spark to ensure queries fit within allocated RAM.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-accent font-bold mt-0.5">•</span>
              <span><strong>Schema Evolution:</strong> Always prefer explicit column projection over wildcard SELECT * in ETL data pipelines to maintain backward compatibility.</span>
            </li>
          </ul>
        </Card>
      </section>

      {/* 12. Interview Preparation (Tiered Beginner, Intermediate, Senior Q&A) */}
      <section id="interview-qa" className="scroll-mt-28">
        <InterviewQuestionCard 
          interviewQuestions={card.interviewQuestions} 
          interviewQuestion={card.interviewQuestion} 
        />
      </section>

      {/* 13. Lesson Summary */}
      <section id="summary" className="scroll-mt-28">
        {card.keyTakeaways && card.keyTakeaways.length > 0 ? (
          <KeyTakeawaysCard keyTakeaways={card.keyTakeaways} />
        ) : (
          <Card className="p-6 md:p-8 bg-surface-1 border-border space-y-3">
            <div className="flex items-center gap-2 font-bold text-lg text-foreground">
              <CheckSquare className="w-5 h-5 text-success" />
              <span>Lesson Summary</span>
            </div>
            <p className="text-sm text-muted-foreground">
              You have completed the core concepts for {card.title}. Review the key architectural takeaways above before proceeding to the next lesson.
            </p>
          </Card>
        )}
      </section>

      {/* Related Concepts */}
      {card.relatedConcepts && card.relatedConcepts.length > 0 && (
        <div id="related" className="scroll-mt-28">
          <RelatedConcepts concepts={card.relatedConcepts} />
        </div>
      )}

      {/* References */}
      <ReferencesCard references={card.references} />

      {/* MDX Body Content (if rendered directly via children) */}
      {children && (
        <div className="prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-headings:text-foreground prose-a:text-accent hover:prose-a:text-accent/80 prose-code:text-foreground prose-code:bg-surface-2 prose-pre:bg-surface-0 prose-pre:border prose-pre:border-border animate-slide-up">
          {children}
        </div>
      )}

      {/* 14. Navigation (Previous Lesson, Back to Module, Next Lesson) */}
      <FlashcardPagination previousCard={previousCard} nextCard={nextCard} />
    </article>
  );
}
