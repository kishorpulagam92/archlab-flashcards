import * as React from "react";
import { AlertTriangle, XCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { CommonMistake } from "@/types";

interface CommonMistakesCardProps {
  commonMistakes?: CommonMistake[];
}

export function CommonMistakesCard({ commonMistakes }: CommonMistakesCardProps) {
  if (!commonMistakes || commonMistakes.length === 0) return null;

  return (
    <section id="common-mistakes" className="mb-12 animate-slide-up scroll-mt-28" aria-labelledby="common-mistakes-heading">
      <div className="flex items-center justify-between mb-4">
        <h2 id="common-mistakes-heading" className="text-xl font-bold text-foreground flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-warning" />
          <span>Common Pitfalls &amp; Anti-Patterns</span>
        </h2>
        <span className="text-xs font-semibold text-warning uppercase tracking-wider bg-warning/10 px-2.5 py-1 rounded-full">
          Avoid These {commonMistakes.length} Errors
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {commonMistakes.map((item, index) => (
          <Card key={index} className="p-5 md:p-6 bg-surface-1 border-warning/30 hover:border-warning/60 transition-colors space-y-3">
            <div className="flex items-start gap-3">
              <XCircle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
              <h3 className="font-bold text-base text-foreground leading-snug">
                {item.mistake}
              </h3>
            </div>
            <div className="p-3 rounded-lg bg-surface-0 border border-border/80 text-xs md:text-sm text-muted-foreground leading-relaxed">
              <span className="font-semibold text-warning">Why it&apos;s incorrect: </span>
              {item.whyIncorrect}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
