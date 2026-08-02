import * as React from "react";
import { BookOpen, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { FlashcardReference } from "@/types";

interface ReferencesCardProps {
  references?: FlashcardReference[];
}

export function ReferencesCard({ references }: ReferencesCardProps) {
  if (!references || references.length === 0) return null;

  return (
    <section id="references" className="mb-12 animate-slide-up scroll-mt-28" aria-labelledby="references-heading">
      <div className="flex items-center justify-between mb-4">
        <h2 id="references-heading" className="text-xl font-bold text-foreground flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-accent" />
          <span>Official References &amp; Docs</span>
        </h2>
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider bg-surface-2 px-2.5 py-1 rounded-full">
          Primary Sources
        </span>
      </div>

      <Card className="p-6 md:p-8 bg-surface-1 border-border">
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {references.map((ref, index) => (
            <li key={index}>
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3.5 rounded-xl bg-surface-0 border border-border/70 hover:border-accent/50 hover:bg-accent/5 transition-all"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="text-xs font-bold font-mono text-accent uppercase tracking-wider px-2 py-0.5 rounded bg-accent/10 shrink-0">
                    {ref.type || 'DOCS'}
                  </span>
                  <span className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors truncate">
                    {ref.title}
                  </span>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent shrink-0 ml-2 transition-colors" />
              </a>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
