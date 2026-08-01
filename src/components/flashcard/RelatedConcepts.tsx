import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

interface Concept {
  slug: string;
  title: string;
  category: string;
}

interface RelatedConceptsProps {
  concepts: Concept[];
  className?: string;
}

export function RelatedConcepts({ concepts, className }: RelatedConceptsProps) {
  if (!concepts || concepts.length === 0) return null;

  return (
    <section className={cn("mt-16 pt-10 border-t border-border", className)} aria-labelledby="related-concepts-title">
      <h2 id="related-concepts-title" className="text-xl font-semibold mb-6 text-foreground">
        Related Concepts
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {concepts.map((concept) => (
          <Link 
            key={`${concept.category}-${concept.slug}`}
            href={`/categories/${concept.category}/${concept.slug}`}
            className="group block outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
          >
            <Card hover className="p-4 h-full flex items-center justify-between gap-4 bg-surface-0">
              <div className="min-w-0">
                <h3 className="font-medium text-foreground truncate group-hover:text-accent transition-colors">
                  {concept.title}
                </h3>
                <p className="text-xs text-muted-foreground capitalize mt-1">
                  {concept.category.replace(/-/g, " ")}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors group-hover:translate-x-0.5 flex-shrink-0" />
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
